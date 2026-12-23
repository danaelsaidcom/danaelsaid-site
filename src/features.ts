// Switches for the two open questions. Flip a value, rebuild, publish. Nothing else changes.
// SHOW_TUITION (also needs the data pasted into tuition.ts): when true, an "Annual tuition (AUD)" column appears in the programmes table,
//   for rows that have a verified figure in tuition.ts (others show "Being confirmed").
// SHOW_WHATSAPP: when true AND WHATSAPP_NUMBER is set (digits only with country code, e.g. 201000000000),
//   a WhatsApp click-to-chat button appears in the contact block.
export const SHOW_TUITION = false;
export const SHOW_WHATSAPP = false;
export const WHATSAPP_NUMBER = '';

// PHONE_NUMBER: the phone lines are still with the telecom company. Leave '' and the phone row
// stays hidden; paste the number here when it arrives and the row appears by itself.
// Never put a placeholder or a made-up number here.
export const PHONE_NUMBER = '';

// FORM_ENDPOINT: where the contact form delivers.
//   '' = the form opens the visitor's mail app already addressed to info@danaelsaid.com (works on any host, no service, no cost).
//   a POST URL = the browser sends the form there and the service forwards it to info@danaelsaid.com.
// FormSubmit (free, no account) forwards every enquiry to info@danaelsaid.com. The browser POSTs the
// form itself: the service's AJAX endpoint is held by its bot protection, so a fetch from the page never
// answers, while a plain form POST goes through. The address is confirmed once from its first activation email.
export const FORM_ENDPOINT = 'https://formsubmit.co/info@danaelsaid.com';
// Where FormSubmit sends the visitor back after a successful enquiry, so the site shows the
// success note itself instead of a page on the service.
export const FORM_RETURN = 'https://danaelsaid.com/?sent=1';

// Services hidden from the site by the owner's decision (index in the services list: 0 tourism marketing,
// 1 medical tourism, 2 student services, 3 e-services, 4 visa services). A hidden service disappears from
// the menu, the cards, the stats and the enquiry dropdown; its page stays built and opens only from a
// direct link (#medical, #visa) and carries noindex. Remove the index to bring the service back.
export const HIDDEN_SERVICE_INDEXES: number[] = [1, 4];

// SITE_NOINDEX: keep every page of the site out of search engines while it is an internal
// link only (no announcement, no indexing). Set to false only when the site goes on its own
// domain and the owner wants it indexed.
export const SITE_NOINDEX = true;
