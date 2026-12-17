import test from 'node:test';
import assert from 'node:assert/strict';
import { createAnalyticsAdapter } from './analytics';

test('analytics differentiates page views, interactions, and outbound clicks without firing Purchase', () => {
  const fbCalls: Array<{ command: string; event: string; params?: Record<string, unknown> }> = [];
  const gaCalls: Array<{ command: string; event: string; params?: Record<string, unknown> }> = [];

  const adapter = createAnalyticsAdapter(() => ({
    fbq: (command, event, params) => fbCalls.push({ command, event, params }),
    gtag: (command, event, params) => gaCalls.push({ command, event, params }),
  }));

  adapter.track('page_view', { label: 'Barista en Casa' });
  adapter.track('section_interaction', { section: 'methods', label: 'aeropress' });
  adapter.track('outbound_hotmart_click', {
    section: 'hero_panel',
    label: 'Obtener la guía',
    destinationUrl: 'https://hotmart.com/example',
  });

  assert.equal(adapter.getHistory().length, 3);
  assert.equal(fbCalls[0].event, 'ViewContent');
  assert.equal(fbCalls[1].event, 'SectionInteraction');
  assert.equal(fbCalls[2].event, 'InitiateCheckout');

  assert.equal(gaCalls[0].event, 'page_view');
  assert.equal(gaCalls[1].event, 'select_content');
  assert.equal(gaCalls[2].event, 'begin_checkout');

  // Must never fire Purchase on CTA click
  assert.equal(
    fbCalls.some((c) => c.event === 'Purchase'),
    false
  );
  assert.equal(
    gaCalls.some((c) => c.event === 'purchase'),
    false
  );
});
