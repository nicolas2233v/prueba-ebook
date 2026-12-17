import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCheckoutUrl, formatDemoPrice } from './checkout';

const BASE =
  'https://hotmart.com/es/marketplace/productos/barista-en-casa-cafe-de-especialidad/E96952435F';

test('buildCheckoutUrl preserves incoming UTM and click IDs', () => {
  const result = buildCheckoutUrl(
    BASE,
    '?utm_source=instagram&utm_medium=paid&utm_campaign=cold_launch&fbclid=abc123&ignored=foo',
    'hero_cta'
  );
  const parsed = new URL(result);
  assert.equal(parsed.searchParams.get('utm_source'), 'instagram');
  assert.equal(parsed.searchParams.get('utm_medium'), 'paid');
  assert.equal(parsed.searchParams.get('utm_campaign'), 'cold_launch');
  assert.equal(parsed.searchParams.get('fbclid'), 'abc123');
  assert.equal(parsed.searchParams.get('src'), 'hero_cta');
  assert.equal(parsed.searchParams.get('ignored'), null);
});

test('buildCheckoutUrl does not overwrite incoming src parameter', () => {
  const result = buildCheckoutUrl(BASE, '?src=existing_ad', 'offer_cta');
  const parsed = new URL(result);
  assert.equal(parsed.searchParams.get('src'), 'existing_ad');
});

test('buildCheckoutUrl falls back cleanly when base URL is malformed', () => {
  assert.equal(buildCheckoutUrl('not-a-valid-url', '?utm_source=fb'), 'not-a-valid-url');
});

test('formatDemoPrice formats USD amount with Spanish decimal comma', () => {
  assert.equal(formatDemoPrice('USD', 14.9), 'USD 14,90');
});
