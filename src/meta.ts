// Page metadata. The hosted build supplies its own shell, so the head tags are set
// from here as well; a static deployment can also carry them in index.html.
const FAVICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAeFBMVEUDAwQvLSp1aE+tlG3Lso63qI2XiGtURzNpW0TYw56Kc1GJe2jz4Lzr1rIlHBRIOihELxsbHCIvJhv87MegeFBWUkbHtqVrVDhza2fFqHkeICaphlqnmYW6qHnWw5SVg12WjIXTzMX4+Pa1r6e+v8WUYDTOm1PInGOBBhmeAAACv0lEQVRIx+1VYXejOAy0BLFcs5WwEqoUks01vb39///wZKBN0mva+3437+E8YMaSRxIJ4X/MAGxaxybSv6Kn9qFtMuauaX88Rv6OLm2be+JCSQtR97jtvuZju6tEygQZBwSI26ev+b0apSJpGFKC1O0H+PFwn2/PPacCRgIOSojgiu3mHp8bpxJJCcUxjiPQfp/2uL3nVppYmUrgnKcIswjSQLD5PATblEPll5AnIxxiPAwwpn3ptptPYsgui7tZ9w0YMcTjsWtwhIKDps02fuTTJL6W8i7AnxjC6Gf3ayxpe7jl9wt/UYR0wpB+uqzAikIfKjjZ/LPwF8FzOqUyvitwC9cFmHhmvt3m5AfHUL2FOathgIfrpHakRDrHWAQmExIQ1Wr4wSVGTI+XRtQds798ExSznIVOzXERjGPBOPBjulhUC3Bj9ZpeeUPqKLQXa1MVSFCvLrP6UoISSAEq7g8lKAkpNJeCo80CElMrGZQskGkuE4xNOZ1SBHNB114irAI2MZAMnqIY50Anagg78CcuyBeB4RpBVI2dawoGPkRY5wgxFUIJp+bSR5mr4AbKFd66dZkFTb68zDofWhlUQUBUBDxerQTVEXFbiNsrH5FUlsJduVrmvUs1TT0ta6++IJI1rLdlzgHiH/vyVob6sPBVRotPS3IVwsPTy/n8Wmpia8v4vN98oiDb++R5sMPm9Xw+p8DvHSrPFm4gSOsOHpue/jy8vrwcaO76+pyO+HHkxEw4VG95+vUUuxhf27+qL8RsuUnhH2Ayf18V/a8p77tD+7vuLxqoyRo+g5fYY3gGarvdsf297s+I4XOwUTWp5sy99NU0L57IpHcEHqL3I/qeq10CtUOyhXBfITzzfVH1AKBf8mevdGazj5MvTF/zPWuqB6klr5cYQvgOLjGqrWoO+Za+nnYW9d/+wf1X8De/hS+J54tDEQAAAABJRU5ErkJggg==';

const META = {
    ar: {
        title: 'DANA ELSAID — دانا السعيد | للاستثمار والتسويق السياحي',
        desc: 'شركة مصرية ذات مسؤولية محدودة تقدم التسويق السياحي وخدمات الطلبة والخدمات الإلكترونية. للتواصل: info@danaelsaid.com',
        locale: 'ar_EG',
    },
    en: {
        title: 'DANA ELSAID — Investment and Tourism Marketing',
        desc: 'An Egyptian limited liability company offering tourism marketing, student services and e-services. Contact: info@danaelsaid.com',
        locale: 'en_GB',
    },
} as const;

function tag(sel: string, make: () => HTMLElement) {
    let el = document.head.querySelector(sel) as HTMLElement | null;
    if (!el) { el = make(); document.head.appendChild(el); }
    return el;
}

export function applyMeta(lang: 'ar' | 'en') {
    const m = META[lang];
    document.title = m.title;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    tag('meta[name=description]', () => {
        const e = document.createElement('meta'); e.setAttribute('name', 'description'); return e;
    }).setAttribute('content', m.desc);
    const og = (p: string, v: string) => tag('meta[property="og:' + p + '"]', () => {
        const e = document.createElement('meta'); e.setAttribute('property', 'og:' + p); return e;
    }).setAttribute('content', v);
    og('type', 'website');
    og('site_name', 'DANA ELSAID');
    og('title', m.title);
    og('description', m.desc);
    og('locale', m.locale);
    tag('meta[name=robots]', () => {
        const e = document.createElement('meta'); e.setAttribute('name', 'robots'); return e;
    }).setAttribute('content', 'noindex,nofollow');
    tag('link[rel=icon]', () => {
        const e = document.createElement('link'); e.setAttribute('rel', 'icon'); return e;
    }).setAttribute('href', FAVICON);
}
