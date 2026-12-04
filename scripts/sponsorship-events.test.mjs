import test from 'node:test';
import assert from 'node:assert/strict';
import { sponsorshipEvent } from '../lib/sponsorship-events.ts';

test('the sponsorship shortcut and each contact have distinct measurable actions', () => {
  assert.deepEqual(sponsorshipEvent('open'), { name: 'sponsorship_cta_click', params: { placement: 'homepage_floating' } });
  for (const contact of ['rishi', 'ananya']) {
    assert.deepEqual(sponsorshipEvent(contact), { name: 'sponsorship_contact_click', params: { contact, method: 'phone', placement: 'homepage' } });
  }
});

test('unrecognized actions and telephone data are never forwarded to analytics', () => {
  for (const value of [null, '', 'other', 'tel:+917999628016', '7999628016']) {
    assert.equal(sponsorshipEvent(value), null);
  }
});
