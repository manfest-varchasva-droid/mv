type SponsorshipEvent = {
  name: string;
  params: Record<string, string>;
};

/** Closed identifiers keep phone URLs and free-form link text out of analytics. */
export function sponsorshipEvent(action: string | null): SponsorshipEvent | null {
  if (action === 'open') {
    return { name: 'sponsorship_cta_click', params: { placement: 'homepage_floating' } };
  }
  if (action === 'rishi' || action === 'ananya') {
    return { name: 'sponsorship_contact_click', params: { contact: action, method: 'phone', placement: 'homepage' } };
  }
  return null;
}
