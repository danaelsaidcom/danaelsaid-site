// Editable content for the "Visa Services" page (service index 4).
// The owner hides or shows it in features.ts (HIDDEN_SERVICE_INDEXES). It is hidden by default:
// no card, no menu item, no enquiry dropdown entry; the page opens only from its own #visa link.
//
// Wording rules for this page (owner's instructions, 10 Dec):
//   - prepare, assess, arrange only. Never promise a result, a visa, or an acceptance rate.
//   - our fees are service fees only, in Egyptian pounds. Never present a government or embassy
//     fee as ours; the applicant pays those directly to the authority.
//   - no country is named as a service we can secure, and nothing refers to a personal file.

type L<T> = { ar: T; en: T };

import visaData from '../content/visa.json';

// Content lives in content/visa.json so it can be edited from the control panel.
export const VISA = (visaData as any) as {
    intro: L<{ lead: string; body: string }>;
    pillars: L<{ t: string; d: string }[]>;
    steps: L<{ t: string; d: string }[]>;
    note: L<string>;
    labels: L<{ subs: string; steps: string; note: string; ask: string }>;
};
