import React, { useState } from 'react';
import { FORM_ENDPOINT, FORM_RETURN } from './features';

export const CONTACT_EMAIL = 'info@danaelsaid.com';

// One form, used in the hero, in the contact section and on each service page.
// Delivery: if FORM_ENDPOINT is set in features.ts the enquiry is POSTed there and
// forwarded to CONTACT_EMAIL silently; with no endpoint it opens the visitor's mail app
// already addressed to CONTACT_EMAIL, so the form works on any host with no service.
type Status = 'idle' | 'sending' | 'ok' | 'mail' | 'err';

const L = {
    ar: {
        title: 'أرسل استفسارك',
        sub: 'اكتب بياناتك، ونرد عليك على بريدك الإلكتروني.',
        name: 'الاسم', email: 'بريدك الإلكتروني', phone: 'رقم هاتفك (اختياري)',
        service: 'الخدمة', any: 'استفسار عام', msg: 'رسالتك',
        send: 'إرسال الاستفسار', sending: 'جارٍ الإرسال…',
        ok: 'وصلنا استفسارك. شكرًا لك، وسنرد على بريدك في أقرب وقت.',
        mail: 'فتحنا تطبيق البريد على جهازك والرسالة جاهزة إلى info@danaelsaid.com — اضغط إرسال من هناك.',
        err: 'لم يصل الإرسال. جرّب مرة أخرى، أو اكتب لنا مباشرة على info@danaelsaid.com.',
        note: 'بياناتك تُستخدم للرد على استفسارك فقط.',
        fallback: 'لو ما وصلش الإرسال، اكتب لنا على',
        subject: 'استفسار من الموقع',
    },
    en: {
        title: 'Send your enquiry',
        sub: 'Leave your details and we will reply to your email.',
        name: 'Your name', email: 'Your email', phone: 'Your phone (optional)',
        service: 'Service', any: 'General enquiry', msg: 'Your message',
        send: 'Send enquiry', sending: 'Sending…',
        ok: 'Thank you, your enquiry reached us. We will reply to your email shortly.',
        mail: 'Your mail app is open with the message ready to info@danaelsaid.com — press send there.',
        err: 'The message did not go through. Try again, or write to info@danaelsaid.com directly.',
        note: 'Your details are used only to answer your enquiry.',
        fallback: 'If the form does not go through, write to',
        subject: 'Website enquiry',
    },
} as const;

// Native POST to the form service. The browser sends the form straight to FormSubmit, which
// forwards it to CONTACT_EMAIL and sends the visitor back to FORM_RETURN, where the site shows the
// success note. (A fetch to the service hangs behind its bot protection, so this is a real POST.)
export function submitEnquiry(form: HTMLFormElement, subject: string) {
    const add = (name: string, value: string) => {
        let el = form.querySelector<HTMLInputElement>('input[name="' + name + '"]');
        if (!el) { el = document.createElement('input'); el.type = 'hidden'; el.name = name; form.appendChild(el); }
        el.value = value;
    };
    form.setAttribute('action', FORM_ENDPOINT);
    form.setAttribute('method', 'POST');
    add('_subject', subject);
    add('_template', 'table');
    add('_captcha', 'false');
    add('_next', FORM_RETURN);
    form.submit();
}

export function StatusNote({ lang, st }: { lang: 'ar' | 'en'; st: Status }) {
    const t = L[lang];
    if (st === 'ok') return <p className="cstatus ok" role="status">{t.ok}</p>;
    if (st === 'mail') return <p className="cstatus ok" role="status">{t.mail}</p>;
    if (st === 'err') return <p className="cstatus err" role="alert">{t.err} <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>;
    return null;
}

export function ContactForm({ lang, service, services }: { lang: 'ar' | 'en'; service?: string | null; services?: string[] }) {
    const t = L[lang];
    const [st, setSt] = useState<Status>('idle');
    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const chosen = String(new FormData(form).get('service') || '').trim() || t.any;
        setSt('sending');
        submitEnquiry(form, t.subject + ': ' + chosen);
    };
    const list = services && services.length ? services : [];
    return (
        <form className="cform" onSubmit={onSubmit} noValidate={false}>
            <h3>{t.title}</h3>
            <p className="csub">{t.sub}</p>
            <div className="row">
                <input name="name" required placeholder={t.name} aria-label={t.name} autoComplete="name" />
                <input name="email" type="email" required placeholder={t.email} aria-label={t.email} autoComplete="email" dir="ltr" />
            </div>
            <div className="row">
                <input name="phone" type="tel" placeholder={t.phone} aria-label={t.phone} autoComplete="tel" dir="ltr" />
                {list.length > 0 ? (
                    <select name="service" aria-label={t.service} defaultValue={service || ''}>
                        {service ? <option value={service}>{service}</option> : <option value="">{t.any}</option>}
                        {list.filter((s) => s !== service).map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                ) : (
                    <input type="hidden" name="service" value={service || ''} />
                )}
            </div>
            <textarea name="message" required rows={4} placeholder={t.msg} aria-label={t.msg} />
            <input name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="btn" disabled={st === 'sending'}>{st === 'sending' ? t.sending : t.send}</button>
            <StatusNote lang={lang} st={st} />
            <p className="cnote">{t.note} {t.fallback} <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>
        </form>
    );
}
