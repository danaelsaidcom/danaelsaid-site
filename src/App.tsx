import React, { useEffect, useRef, useState } from 'react';
const seal = '/media/seal.webp';
const sky = '/media/sky.webp';
const center = '/media/center.webp';
const pillarL = '/media/pillar-l.webp';
const pillarR = '/media/pillar-r.webp';
const bgTourism = '/media/bg-tourism.webp';
const bgMedical = '/media/bg-medical.webp';
const bgStudents = '/media/bg-students.webp';
const bgEservices = '/media/bg-eservices.webp';
const pagebg = '/media/sitebg.webp';
const bgVisa = '/media/bg-visa.webp';
import { PROGRAMMES, STUDY_LABELS } from './programmes';
import { SHOW_TUITION, SHOW_WHATSAPP, WHATSAPP_NUMBER, PHONE_NUMBER, HIDDEN_SERVICE_INDEXES, SITE_NOINDEX } from './features';
import { ContactForm, StatusNote, submitEnquiry } from './ContactForm';
import { applyMeta } from './meta';
import { TUITION_AUD } from './tuition';
import { TOURISM, HOTEL_PACKAGES } from './tourism';
import { VISA } from './visa';
import siteText from '../content/site.json';

// Swappable background slot per service (same order as the cards).
// To use his own media: replace the file in src/photos/bg-*.webp. Keep photos under ~150 KB (webp, 1600px wide),
// bright and airy so the light cream overlay keeps the dark text readable.
// The site-wide background is src/photos/sitebg.webp (swap the same way, ~1920px wide, under ~250 KB).
const SLOTS: { image: string; pos?: string }[] = [
    { image: bgTourism }, { image: bgMedical }, { image: bgStudents }, { image: bgEservices },
    { image: bgVisa },
];

// Hidden services open only from their own link. Key = the hash, value = service index.
const HIDDEN_LINKS: Record<string, number> = { medical: 1, visa: 4 };

const NAME = 'Dana Elsaid for Investment and Tourism Marketing';
const EMAIL = 'info@danaelsaid.com';

const icons = [
    <path d="M2 12l20-9-6 18-4-8-10-1z" />,
    <path d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z" />,
    <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5" /></>,
    <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
    <><rect x="5" y="2.5" width="14" height="19" rx="2.5" /><circle cx="12" cy="9.6" r="3.1" /><path d="M8.8 17.6h6.4" /></>,
];

const T = siteText as { ar: any; en: any };

export function App() {
    const [lang, setLang] = useState<'ar' | 'en'>('ar');
    const [active, setActive] = useState(0);
    const [view, setView] = useState<'home' | number>('home');
    const [menu, setMenu] = useState(false);
    const [ctry, setCtry] = useState('all');
    const [stStatus, setStStatus] = useState<'idle' | 'sending' | 'ok' | 'mail' | 'err'>('idle');
    // The form service sends the visitor back with ?sent=1 after a delivered enquiry.
    const [sent, setSent] = useState(false);
    useEffect(() => {
        const u = new URL(window.location.href);
        if (u.searchParams.get('sent') === '1') {
            setSent(true);
            u.searchParams.delete('sent');
            window.history.replaceState({}, '', u.pathname + (u.search || '') + u.hash);
        }
    }, []);
    const t = T[lang];
    // services shown on the site (the owner can hide one in features.ts)
    const VIS = t.cards.map((_, i) => i).filter((i) => !HIDDEN_SERVICE_INDEXES.includes(i));
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => { applyMeta(lang); }, [lang]);
    // a hidden service page opens only from its own link, and asks search engines to stay out
    useEffect(() => {
        const h = window.location.hash.replace('#', '').toLowerCase();
        const i = HIDDEN_LINKS[h];
        if (i !== undefined && HIDDEN_SERVICE_INDEXES.includes(i)) setView(i);
    }, []);
    useEffect(() => {
        const hiddenView = typeof view === 'number' && HIDDEN_SERVICE_INDEXES.includes(view);
        let m = document.head.querySelector('meta[name=robots]') as HTMLMetaElement | null;
        if (SITE_NOINDEX || hiddenView) {
            if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'robots'); document.head.appendChild(m); }
            m.setAttribute('content', 'noindex,nofollow');
        } else if (m) { m.remove(); }
    }, [view]);
    useEffect(() => {
        const el = root.current;
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
        const count = (n: HTMLElement) => {
            const target = Number(n.dataset.n);
            if (reduce) { n.textContent = String(target); return; }
            let i = 0;
            const id = window.setInterval(() => { i++; n.textContent = String(i); if (i >= target) window.clearInterval(id); }, 220);
        };
        const show = (e: Element) => { e.classList.add('in'); e.querySelectorAll<HTMLElement>('[data-n]').forEach(count); };
        const items = Array.from(el.querySelectorAll('.rv'));
        if (reduce || !('IntersectionObserver' in window)) { items.forEach(show); return; }
        const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { show(x.target); io.unobserve(x.target); } }), { threshold: 0.12 });
        items.forEach((e) => io.observe(e));
        const fallback = window.setTimeout(() => items.forEach((e) => { if (!e.classList.contains('in')) show(e); }), 2500);
        let raf = 0;
        const setP = (x: number, y: number) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { el.style.setProperty('--px', x.toFixed(3)); el.style.setProperty('--py', y.toFixed(3)); }); };
        const onMove = (e: PointerEvent) => setP(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
        const onScroll = () => { const r = el.getBoundingClientRect(); setP(0, Math.max(-0.5, Math.min(0.5, -r.top / 4000))); };
        if (!reduce) { window.addEventListener('pointermove', onMove, { passive: true }); window.addEventListener('scroll', onScroll, { passive: true, capture: true }); }
        return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll, true); io.disconnect(); window.clearTimeout(fallback); };
    }, [view]);
    const d = (s: string) => ({ ['--d' as string]: s });
    const openService = (i: number) => { setView(i); window.scrollTo({ top: 0 }); };
    const goMenu = (svc: number | null, anchor?: string) => {
        setMenu(false);
        if (svc !== null) { setView(svc); window.scrollTo({ top: 0 }); return; }
        setView('home');
        window.setTimeout(() => { const el = anchor ? document.getElementById(anchor) : null; if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); else window.scrollTo({ top: 0 }); }, 80);
    };
    const swipe = useRef<number | null>(null);
    const moved = useRef(false);
    const step = (n: number) => setActive((a) => (a + n + VIS.length) % VIS.length);
    const onPD = (e: React.PointerEvent) => { swipe.current = e.clientX; };
    const onPU = (e: React.PointerEvent) => { if (swipe.current === null) return; const dx = e.clientX - swipe.current; swipe.current = null; if (Math.abs(dx) > 40) { step(dx < 0 ? 1 : -1); moved.current = true; window.setTimeout(() => { moved.current = false; }, 150); } };
    // wheel to rotate while hovering the windows (non-passive so the page does not fight the rotation)
    useEffect(() => {
        if (view !== 'home') return;
        const el = root.current?.querySelector('.coverflow');
        if (!el) return;
        let last = 0;
        const h = (e: Event) => {
            const w = e as WheelEvent;
            e.preventDefault();
            const now = Date.now();
            if (now - last < 320) return;
            last = now;
            step(Math.abs(w.deltaX) > Math.abs(w.deltaY) ? (w.deltaX > 0 ? 1 : -1) : (w.deltaY > 0 ? 1 : -1));
        };
        el.addEventListener('wheel', h, { passive: false });
        return () => el.removeEventListener('wheel', h);
    }, [view, lang]);
    const cflowOff = (pos: number) => { let o = pos - active; if (o > 2) o -= VIS.length; if (o < -1) o += VIS.length; return o; }; // -1,0,1 visible; 2 hidden behind
    const serviceNames = VIS.map((i) => t.cards[i].t);
    return <div className="dn-root" dir={t.dir} lang={lang} ref={root}>
        {sent && <div className="sentbar" role="status"><span>{t.sent}</span><button type="button" aria-label={t.close} onClick={() => setSent(false)}>×</button></div>}
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs><linearGradient id="gold3d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1b8" /><stop offset=".45" stopColor="#d4a949" /><stop offset="1" stopColor="#8a6420" /></linearGradient></defs></svg>
        <div className="pagebg" aria-hidden="true"><img src={pagebg} alt="" /></div>
        <nav className="nav">
            <div className="navl"><button type="button" className="burger" aria-label={lang === 'ar' ? 'القائمة' : 'Menu'} aria-expanded={menu} onClick={() => setMenu(true)}><i /><i /><i /></button>
            <span className="brand"><img src={seal} alt="Dana Elsaid seal" /><bdi dir="ltr">DANA ELSAID</bdi></span></div>
            <div className="right">
                {view === 'home' && <ul><li><a href="#services">{t.nav[0]}</a></li><li><a href="#about">{t.nav[1]}</a></li><li><a href="#contact">{t.nav[2]}</a></li></ul>}
                <button type="button" className="lang" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{t.toggle}</button>
            </div>
        </nav>
        <div className={'drawer-wrap' + (menu ? ' open' : '')} aria-hidden={!menu}>
            <div className="drawer-ov" onClick={() => setMenu(false)} />
            <aside className="drawer" role="dialog" aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}>
                <div className="dh"><b>{lang === 'ar' ? 'القائمة' : 'Menu'}</b><button type="button" className="dx" aria-label={lang === 'ar' ? 'إغلاق' : 'Close'} onClick={() => setMenu(false)}>×</button></div>
                <button type="button" onClick={() => goMenu(null, '')}>{lang === 'ar' ? 'الرئيسية' : 'Home'}</button>
                <div className="dsec">{t.services}</div>
                {VIS.map((i) => <button type="button" key={i} className="dsv" onClick={() => goMenu(i)}><span className="ic sm"><svg viewBox="0 0 24 24">{icons[i]}</svg></span>{t.cards[i].t}</button>)}
                <div className="dsec">{lang === 'ar' ? 'الشركة' : 'Company'}</div>
                <button type="button" onClick={() => goMenu(null, 'study')}>{STUDY_LABELS[lang].title}</button>
                <button type="button" onClick={() => goMenu(null, 'about')}>{t.nav[1]}</button>
                <button type="button" onClick={() => goMenu(null, 'contact')}>{t.nav[2]}</button>
            </aside>
        </div>
        {view === 'home' ? <>
        <header className="hero">
            <h1 className="sr-only">{lang === 'ar' ? 'دانا السعيد للاستثمار والتسويق السياحي' : NAME}</h1>
            <div className="banner" dir="ltr" role="img" aria-label={NAME}>
                <div className="sky" style={{ backgroundImage: `url(${sky})` }} />
                <div className="center"><img src={center} alt="" /><div className="nm"><b dir="ltr">DANA ELSAID</b><i dir="ltr">for Investment and Tourism Marketing</i></div></div>
                <img className="pl" src={pillarL} alt="" />
                <img className="pr" src={pillarR} alt="" />
            </div>
            <div className="intro-band">
                <div className="in-w hero-grid">
                    <div className="hero-copy">
                        <p className="rv" style={d('.2s')}>{t.intro}</p>
                        <a className="btn rv" style={d('.35s')} href="#contact">{t.cta}</a>
                    </div>
                    <div className="rv" style={d('.5s')}><ContactForm lang={lang} services={serviceNames} /></div>
                </div>
            </div>
        </header>
        <section className="band svtabs" id="services">
            <div className="tabbgs" aria-hidden="true">{SLOTS.map((s, i) => <img key={i} src={s.image} alt="" className={i === VIS[active] ? 'on' : ''} style={{ objectPosition: s.pos || 'center' }} />)}<div className="ov" /></div>
            <div className="in-w">
                <h2 className="rv">{t.services}</h2>
                <div className="coverflow rv" onPointerDown={onPD} onPointerUp={onPU}>
                    {VIS.flatMap((i, pos) => {
                        const c = t.cards[i];
                        const o = cflowOff(pos);
                        const offs = o === 2 ? [2, -2] : [o];
                        return offs.map((oo, k) => {
                            const cls = oo === 0 ? 'cflow-card center' : 'cflow-card side';
                            return <div key={i + '-' + k} className={cls} data-off={oo} onClick={() => { if (moved.current) return; if (oo === 0) openService(i); }} role={oo === 0 ? 'button' : undefined} aria-label={c.t} aria-hidden={oo !== 0}>
                                <div className="cbg" aria-hidden="true"><img src={SLOTS[i].image} alt="" style={{ objectPosition: SLOTS[i].pos || 'center' }} /><div className="ov" /></div>
                                <div className="ic big"><svg viewBox="0 0 24 24">{icons[i]}</svg></div>
                                <h3>{c.t}</h3>
                                <div className="en">{c.s}</div>
                                <p className="det">{c.d}</p>
                                {oo === 0 && <button type="button" className="btn" onClick={(e) => { e.stopPropagation(); openService(i); }}>{t.details}</button>}
                            </div>;
                        });
                    })}
                </div>
                <div className="svgrid rv">
                    {VIS.map((i) => { const c = t.cards[i]; return <button type="button" key={i} className="svcard" onClick={() => openService(i)} aria-label={c.t}>
                        <div className="cbg" aria-hidden="true"><img src={SLOTS[i].image} alt="" loading="lazy" style={{ objectPosition: SLOTS[i].pos || 'center' }} /><div className="ov" /></div>
                        <div className="ic big"><svg viewBox="0 0 24 24">{icons[i]}</svg></div>
                        <h3>{c.t}</h3>
                        <div className="en">{c.s}</div>
                        <p>{c.d}</p>
                        <span className="btn">{t.details}</span>
                    </button>; })}
                </div>
            </div>
        </section>
        <section className="band s1"><div className="in-w">
            <div className="stats rv">
                <div><b data-n={VIS.length}>0</b><span>{t.stats[0]}</span></div>
                <div><b data-n="2">0</b><span>{t.stats[1]}</span></div>
            </div>
        </div></section>
        <section className="band study" id="study"><div className="in-w">
            {(() => { const Q = STUDY_LABELS[lang]; const countries = Array.from(new Set(PROGRAMMES.map(r => r.country.en))); const rows = PROGRAMMES.filter(r => ctry === 'all' || r.country.en === ctry);
            const sendStudent = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const form = e.currentTarget; const g = (k: string) => String(new FormData(form).get(k) || '').trim();
                setStStatus('sending');
                submitEnquiry(form, (lang === 'ar' ? 'استفسار طالب: ' : 'Student enquiry: ') + g('name')); };
            return <>
                <h2 className="rv">{Q.title}</h2>
                <p className="rv study-lead">{Q.lead}</p>
                <h3 className="rv study-sub">{Q.sub}</h3>
                <p className="rv study-note" role="note">{Q.disc}</p>
                <div className="chips rv"><button type="button" className={ctry === 'all' ? 'on' : ''} onClick={() => setCtry('all')}>{Q.all}</button>{countries.map(c => { const r = PROGRAMMES.find(x => x.country.en === c)!; return <button type="button" key={c} className={ctry === c ? 'on' : ''} onClick={() => setCtry(c)}>{r.country[lang]}</button>; })}</div>
                <div className="ptable rv" role="table"><div className={'prow phead' + (SHOW_TUITION ? ' tu' : '')} role="row">{[...Q.cols, ...(SHOW_TUITION ? [Q.tuition] : [])].map(c => <span key={c} role="columnheader">{c}</span>)}</div>
                    {rows.length === 0 && <div className="prow"><span>{Q.empty}</span></div>}
                    {rows.map((r, i) => <div className={'prow' + (SHOW_TUITION ? ' tu' : '')} role="row" key={i}><span data-l={Q.cols[0]}>{r.country[lang]}</span><span data-l={Q.cols[1]}>{r.university[lang]}{r.placeholder && <em className="smp">{Q.sample}</em>}</span><span data-l={Q.cols[2]}>{r.field[lang]}</span><span data-l={Q.cols[3]}>{r.entry[lang]}</span>{SHOW_TUITION && <span data-l={Q.tuition}>{TUITION_AUD[PROGRAMMES.indexOf(r)] ? 'AUD ' + TUITION_AUD[PROGRAMMES.indexOf(r)]!.toLocaleString('en-US') : Q.tba}</span>}</div>)}
                </div>
                <h3 className="rv study-sub">{Q.formTitle}</h3>
                <form className="inq stform rv" onSubmit={sendStudent}>
                    <input name="name" required placeholder={Q.name} autoComplete="name" />
                    <input name="phone" type="tel" required placeholder={Q.phone} autoComplete="tel" dir="ltr" />
                    <input name="email" type="email" required placeholder={Q.email} autoComplete="email" dir="ltr" />
                    <input name="nat" required placeholder={Q.nat} />
                    <select name="country" required defaultValue=""><option value="" disabled>{Q.country}</option>{countries.map(c => { const r = PROGRAMMES.find(x => x.country.en === c)!; return <option key={c} value={r.country.en}>{r.country[lang]}</option>; })}</select>
                    <select name="level" required defaultValue=""><option value="" disabled>{Q.level}</option>{Q.levels.map(v => <option key={v} value={v}>{v}</option>)}</select>
                    <input name="intake" required placeholder={Q.intake} inputMode="numeric" />
                    <button type="submit" className="btn" disabled={stStatus === 'sending'}>{Q.send}</button>
                    <StatusNote lang={lang} st={stStatus} />
                    <small>{lang === 'ar' ? 'بياناتك تُستخدم للرد على استفسارك فقط.' : 'Your details are used only to answer your enquiry.'}</small>
                </form>
            </>; })()}
        </div></section>
        <section className="band s2"><div className="in-w">
            <h2 id="about" className="rv">{t.about}</h2>
            <dl className="facts rv"><dt>{t.legal}</dt><dd><bdi dir="ltr">{NAME}</bdi>{t.legalTail}</dd></dl>
        </div></section>
        <section className="band s3"><div className="skybg" style={{ backgroundImage: `url(${sky})` }} /><div className="in-w">
            <h2 id="contact" className="rv">{t.contact}</h2>
            <div className="facts rv">
                <p>{t.email}: <strong><bdi dir="ltr">{EMAIL}</bdi></strong></p>
                {PHONE_NUMBER && <p>{lang === 'ar' ? 'هاتف' : 'Phone'}: <strong><bdi dir="ltr">{PHONE_NUMBER}</bdi></strong></p>}
                {SHOW_WHATSAPP && WHATSAPP_NUMBER && <p className="wa-row">{lang === 'ar' ? 'واتساب' : 'WhatsApp'}: <strong><bdi dir="ltr">+{WHATSAPP_NUMBER.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3 $4')}</bdi></strong> <a className="btn wa-btn" href={'https://wa.me/' + WHATSAPP_NUMBER} target="_blank" rel="noopener">{lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</a></p>}
            </div>
            <div className="rv" id="contact-form"><ContactForm lang={lang} services={serviceNames} /></div>
        </div></section>
        </> : <section className="band svc-page">
            <div className="bgslot" aria-hidden="true"><img src={SLOTS[view].image} alt="" style={{ objectPosition: SLOTS[view].pos || 'center' }} /><div className="ov" /></div>
            <div className="in-w svc-page-in fadeup">
                <button type="button" className="back" onClick={() => setView('home')}>{t.back}</button>
                <div className="ic big"><svg viewBox="0 0 24 24">{icons[view]}</svg></div>
                <h1>{t.cards[view].t}</h1>
                <div className="en">{t.cards[view].s}</div>
                <p>{t.cards[view].d}</p>
                {view === 0 && (() => { const X = TOURISM, L = X.labels[lang]; return <div className="blocks">
                    <div className="blk lead"><h2>{X.intro[lang].lead}</h2><p>{X.intro[lang].body}</p></div>
                    <div className="blk pkgblk"><h2 className="bh">{L.packages}</h2>
                        <p className="pkg-note">{HOTEL_PACKAGES.length === 0 ? L.pkgEmpty : ''}</p>
                        <div className="pkgs">
                            {(HOTEL_PACKAGES.length ? HOTEL_PACKAGES : [null, null, null]).map((pk, k) => (
                                <article className={'pkg' + (pk ? '' : ' ph')} key={pk ? pk.id : 'ph' + k}>
                                    <div className="pkgimg">{pk && pk.image ? <img src={pk.image} alt={pk.name[lang]} loading="lazy" /> : <span>{L.pkgPhoto}</span>}</div>
                                    <div className="pkgbody">
                                        <h3>{pk ? pk.name[lang] : L.pkgName}</h3>
                                        <p className="pkgmeta">{pk ? pk.place[lang] : L.pkgPlace} · {pk ? pk.nights + ' ' + L.pkgNights : L.pkgNights}</p>
                                        <p className="pkgprice">{pk && pk.price !== null ? pk.price.toLocaleString('en-US') + ' ج.م ' + (pk.priceUnit === 'night' ? L.pkgPerNight : L.pkgPerPackage) : L.pkgPrice}</p>
                                        <ul className="pkginc">{(pk ? pk.includes.map((x) => x[lang]) : [L.pkgInc]).map((x, j) => <li key={j}>{x}</li>)}</ul>
                                        <a className="btn pkgbtn" href="#inq">{L.pkgAsk}</a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                    <div className="blk"><h2 className="bh">{L.images}</h2><div className="gal">{X.images.map((im, k) => <figure key={k}><img src={im.src} alt={im.cap[lang]} loading="lazy" /><figcaption>{im.cap[lang]}</figcaption></figure>)}</div></div>
                    <div className="blk"><h2 className="bh">{L.steps}</h2><ol className="stp">{X.steps[lang].map((st, k) => <li key={k}><span className="n">{k + 1}</span><div><b>{st.t}</b><p>{st.d}</p></div></li>)}</ol></div>
                    <div className="blk"><h2 className="bh">{L.posts}</h2><div className="posts">{X.posts.map((po, k) => <article key={k}><div className="pm"><span className="tg">{po.tag[lang]}</span><time>{po.date}</time></div><h3>{po.t[lang]}</h3><p>{po.d[lang]}</p></article>)}</div></div>
                    <div className="blk"><h2 className="bh">{L.subs}</h2><div className="subs">{X.subs[lang].map((sb, k) => <div key={k} className="sub"><b>{sb.t}</b><p>{sb.d}</p></div>)}</div></div>
                </div>; })()}
                {view === 4 && (() => { const X = VISA, L = X.labels[lang]; return <div className="blocks">
                    <div className="blk lead"><h2>{X.intro[lang].lead}</h2><p>{X.intro[lang].body}</p></div>
                    <div className="blk"><h2 className="bh">{L.subs}</h2><div className="subs three">{X.pillars[lang].map((sb, k) => <div key={k} className="sub"><b>{sb.t}</b><p>{sb.d}</p></div>)}</div></div>
                    <div className="blk"><h2 className="bh">{L.steps}</h2><ol className="stp">{X.steps[lang].map((st, k) => <li key={k}><span className="n">{k + 1}</span><div><b>{st.t}</b><p>{st.d}</p></div></li>)}</ol></div>
                    <div className="blk note"><h2 className="bh">{L.note}</h2><p>{X.note[lang]}</p></div>
                </div>; })()}
                <h2 className="inq-h" id="inq">{view === 0 ? TOURISM.labels[lang].ask : view === 4 ? VISA.labels[lang].ask : t.inquiry}</h2>
                <ContactForm lang={lang} service={t.cards[view].t} services={serviceNames} />
            </div>
        </section>}
        <footer><img src={seal} alt="" />© 2026 <bdi dir="ltr">{NAME}</bdi>. {t.rights}</footer>
    </div>;
}
