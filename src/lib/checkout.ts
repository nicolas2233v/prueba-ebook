const TRACKED_UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
  'src',
  'sck',
] as const;

/**
 * Builds the outbound Hotmart checkout URL while preserving incoming campaign
 * UTM/click parameters and attaching a non-destructive placement tag when absent.
 */
export function buildCheckoutUrl(
  baseUrl: string,
  currentSearch: string = '',
  placement?: string
): string {
  try {
    const target = new URL(baseUrl);
    const incoming = new URLSearchParams(currentSearch);

    for (const key of TRACKED_UTM_KEYS) {
      const value = incoming.get(key);
      if (value && value.trim().length > 0 && !target.searchParams.has(key)) {
        target.searchParams.set(key, value.trim());
      }
    }

    if (placement && placement.trim().length > 0 && !target.searchParams.has('src')) {
      target.searchParams.set('src', placement.trim());
    }

    return target.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * Formats currency values consistently for Spanish editorial presentation.
 */
export function formatDemoPrice(currency: string, amount: number): string {
  const fixed = amount.toFixed(2).replace('.', ',');
  return `${currency} ${fixed}`;
}
