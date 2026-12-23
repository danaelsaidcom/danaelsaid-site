# DANA ELSAID site: how to edit and rebuild

Hosted File: file-01M9ATDS8SPGZMW1SFHNEYZTVJ — published Dec 18, 2026 as ANYONE_WITH_LINK (anyone with the link can open it, no Instinct account).
Internal link only: not announced anywhere, and the site is noindex site-wide (SITE_NOINDEX in src/features.ts).
Public domain danaelsaid.com is NOT pointed here yet. Email info@danaelsaid.com (Namecheap Private Email, MX stays untouched).

## Rules for this site
Services only. Company name always "DANA ELSAID" in English. Email-only contact (info@danaelsaid.com). No phone, no WhatsApp number, no address, no register number, no prices or tuition, no claim to be an agent of any university, no university logos. Style: black, gold, cream; Cairo (Arabic), Cinzel (name).

## Files (src/)
- App.tsx: page structure, Arabic/English text (T), header, menu, services carousel and cards, study-abroad section, contact, enquiry forms (mail-app via mailto:).
- style.css: all styling (later rules override earlier; desktop-size rules are in the @media(min-width:621px) blocks at the end).
- tourism.ts: Tourism Marketing service page content (images, steps, posts, sub-services, hotel packages).
- visa.ts: Visa Services page content (intro, the three service pillars, steps, the fees/no-guarantee note).
- programmes.ts: universities and programmes table (country, university, specialisation, entry text). One row per programme; add a country and its filter chip appears. Entry text is the neutral line until verified per university.
- features.ts: switches SHOW_TUITION, SHOW_WHATSAPP, WHATSAPP_NUMBER, PHONE_NUMBER, FORM_ENDPOINT, and HIDDEN_SERVICE_INDEXES. All OFF/empty now; hidden services are 1 (medical) and 4 (visa). Do not change without the owner's word.
- tuition.ts: empty on purpose (no figures shipped). Data for later is in tuition-data.ts.txt (root, not built).
- photos/: images.

## Search engines
SITE_NOINDEX in src/features.ts is true: every page carries `noindex, nofollow` (index.html head, meta.ts, and the App effect). Set it to false only when the site goes on its own domain and the owner wants it indexed.

## Hidden services
A service listed in HIDDEN_SERVICE_INDEXES (features.ts) keeps its page built but drops out of the menu, the cards, the stats and the enquiry dropdown. It opens only from its own hash link: `#medical` (index 1) and `#visa` (index 4), and the page carries noindex while it is open. Remove the index to bring the service back on the site.

## Rebuild and preview
tools file build --file-id file-01M9ATDS8SPGZMW1SFHNEYZTVJ --operation-id <new unique id> --path <this folder> --json   (returns previewUrl)
Check it in a browser (desktop 1366px and mobile 390px, Arabic and English). Publish only with the owner's go: tools file publish --file-id ... --revision-id ... --generation <current> --operation-id <new> --preview-images '[]'  (generation comes from the previous publish output).

## Go-live (not done, needs the owner's decision)
Free static host plus DNS change at Namecheap; keep MX/SPF records for Private Email. Enquiry form currently opens the visitor's mail app; silent delivery needs a paid form service.
