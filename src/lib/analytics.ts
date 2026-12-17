export type AnalyticsEventName =
  | 'page_view'
  | 'section_interaction'
  | 'outbound_hotmart_click';

export interface AnalyticsPayload {
  event: AnalyticsEventName;
  label?: string;
  section?: string;
  destinationUrl?: string;
  metadata?: Record<string, string | number | boolean>;
  timestamp: number;
}

export interface TrackingVendors {
  fbq?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
}

export interface AnalyticsAdapter {
  track: (
    event: AnalyticsEventName,
    details?: Omit<AnalyticsPayload, 'event' | 'timestamp'>
  ) => AnalyticsPayload;
  getHistory: () => readonly AnalyticsPayload[];
}

/**
 * Creates a configurable tracking adapter supporting Meta Pixel (fbq) and
 * Google Analytics (gtag). Explicitly avoids firing "Purchase" on outbound clicks.
 */
export function createAnalyticsAdapter(
  getVendors: () => TrackingVendors = () => {
    if (typeof window === 'undefined') return {};
    const win = window as unknown as TrackingVendors;
    return { fbq: win.fbq, gtag: win.gtag };
  }
): AnalyticsAdapter {
  const history: AnalyticsPayload[] = [];

  return {
    track(event, details = {}) {
      const payload: AnalyticsPayload = {
        event,
        ...details,
        timestamp: Date.now(),
      };
      history.push(payload);

      const { fbq, gtag } = getVendors();

      if (event === 'page_view') {
        fbq?.('track', 'ViewContent', {
          content_name: details.label ?? 'Barista en Casa',
          content_category: 'ebook',
        });
        gtag?.('event', 'page_view', {
          page_title: details.label ?? 'Barista en Casa',
        });
      } else if (event === 'section_interaction') {
        fbq?.('trackCustom', 'SectionInteraction', {
          section: details.section,
          label: details.label,
          ...details.metadata,
        });
        gtag?.('event', 'select_content', {
          content_type: details.section ?? 'interaction',
          item_id: details.label ?? 'unknown',
        });
      } else if (event === 'outbound_hotmart_click') {
        // Deliberately tracks InitiateCheckout / outbound click — NEVER Purchase
        fbq?.('track', 'InitiateCheckout', {
          content_name: details.label ?? 'Barista en Casa',
          placement: details.section,
        });
        gtag?.('event', 'begin_checkout', {
          item_name: details.label ?? 'Barista en Casa',
          placement: details.section,
          outbound_url: details.destinationUrl,
        });
      }

      return payload;
    },
    getHistory() {
      return history;
    },
  };
}

export const analytics = createAnalyticsAdapter();
