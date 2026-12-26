import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';
import { site } from '../data/portfolio';
import type { InquiryDraft } from '../lib/inquiry';
import { prefersReducedMotion } from '../lib/router';
import { ConfettiGrid } from './Confetti';
import { Mascot } from './Mascot';

interface ContactSectionProps {
  inquiry: InquiryDraft | null;
}

const TYPES = ['Intro call', 'Launch sprint', 'Product partner', 'Just saying hi'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COPY_TIMEOUT = 2200;
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'brief', string>>;

export function ContactSection({ inquiry }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Launch sprint');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState<'email' | 'message' | ''>('');
  const nameRef = useRef<HTMLInputElement | null>(null);
  const briefRef = useRef<HTMLTextAreaElement | null>(null);
  const honeyRef = useRef<HTMLInputElement | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!inquiry) return;
    if (inquiry.name !== undefined) setName(inquiry.name);
    if (inquiry.email !== undefined) setEmail(inquiry.email);
    if (inquiry.projectType) setProjectType(inquiry.projectType);
    if (inquiry.brief !== undefined) setBrief(inquiry.brief);
    setErrors({});
    setStatus('idle');
    setSubmitError('');
    setCopied('');
    const focusTimer = window.setTimeout(() => {
      if (inquiry.email && !inquiry.name) nameRef.current?.focus({ preventScroll: true });
      else briefRef.current?.focus({ preventScroll: true });
    }, 650);
    return () => window.clearTimeout(focusTimer);
  }, [inquiry]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (status !== 'sent' && status !== 'error') return;
    statusRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }, [status]);

  const mailBody = `Hi Ridho,\n\n${brief.trim()}\n\n— ${name.trim()}\n${email.trim()}\nInterested in: ${projectType}`;
  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(`Project inquiry — ${projectType} — ${name.trim() || 'Hello'}`)}&body=${encodeURIComponent(mailBody)}`;

  const clearResult = () => {
    if (status === 'sent' || status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
  };

  const flashCopied = (what: 'email' | 'message') => {
    setCopied(what);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(''), COPY_TIMEOUT);
  };

  const copyText = async (text: string, what: 'email' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      flashCopied(what);
    } catch {
      setCopied('');
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const nextErrors: Errors = {};
    if (!name.trim()) nextErrors.name = 'Please add your name.';
    if (!EMAIL_RE.test(email.trim())) nextErrors.email = 'Add a valid email so I can reply.';
    if (brief.trim().length < 8) nextErrors.brief = 'Tell me a little more about the project (at least a sentence).';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) document.getElementById('contact-email')?.focus();
      else briefRef.current?.focus();
      return;
    }

    // Honeypot: real visitors never see or fill this field.
    if (honeyRef.current?.value) return;

    setStatus('sending');
    setSubmitError('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          message: brief.trim(),
          _subject: `New project inquiry — ${projectType} — ${name.trim()}`,
          _replyto: email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: '',
        }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as { success?: boolean | string; message?: string } | null;
      const ok = response.ok && String(data?.success ?? '').toLowerCase() === 'true';
      const providerMessage = typeof data?.message === 'string' ? data.message : '';

      if (!ok) {
        if (/activation/i.test(providerMessage)) {
          setStatus('error');
          setSubmitError(
            `This form just needs its one-time activation. Open the FormSubmit email sent to ${site.email}, click “Activate Form”, then send your message again.`,
          );
          return;
        }
        throw new Error(providerMessage || `Request failed with status ${response.status}`);
      }

      setStatus('sent');
      setErrors({});
      setBrief('');
    } catch (error) {
      setStatus('error');
      if (error instanceof DOMException && error.name === 'AbortError') {
        setSubmitError('The request timed out. Please try again, or email me directly.');
      } else {
        setSubmitError('Your message could not be sent right now. Please try again in a moment, or email me directly.');
      }
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <ConfettiGrid className="contact-confetti" count={49} columns={7} seed={8} />
      <div className="contact-dots" aria-hidden="true" />

      <div className="contact-mascot cm-1" aria-hidden="true">
        <Mascot type="block" />
      </div>
      <div className="contact-mascot cm-2" aria-hidden="true">
        <Mascot type="orb" />
      </div>
      <div className="contact-mascot cm-3" aria-hidden="true">
        <Mascot type="cone" />
      </div>
      <div className="contact-mascot cm-4" aria-hidden="true">
        <Mascot type="pixel" />
      </div>
      <div className="contact-mascot cm-5" aria-hidden="true">
        <Mascot type="can" />
      </div>
      <div className="contact-mascot cm-6" aria-hidden="true">
        <Mascot type="loop" />
      </div>

      <div className="contact-in">
        <div className="contact-head">
          <p className="eyebrow">Have something in mind?</p>
          <h2 id="contact-title">
            Your idea, <span>plus a builder.</span>
          </h2>
          <p className="contact-sub">
            Tell me what you’re building, what’s getting in the way, or the half-formed idea you can’t stop thinking about.
            I usually reply within one working day.
          </p>
        </div>

        <form className="contact-card" noValidate onSubmit={submit} aria-label="Project inquiry">
          <input
            ref={honeyRef}
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            className="sr-only"
            aria-hidden="true"
          />

          <div className="contact-row">
            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  clearResult();
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && (
                <small className="field-error" id="contact-name-error" role="alert">
                  {errors.name}
                </small>
              )}
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearResult();
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {errors.email && (
                <small className="field-error" id="contact-email-error" role="alert">
                  {errors.email}
                </small>
              )}
            </div>
          </div>

          <fieldset className="contact-types">
            <legend>What kind of conversation?</legend>
            <div className="contact-type-row">
              {TYPES.map((type) => (
                <label key={type} className={`type-chip ${projectType === type ? 'on' : ''}`.trim()}>
                  <input
                    type="radio"
                    name="project-type"
                    value={type}
                    checked={projectType === type}
                    onChange={() => {
                      setProjectType(type);
                      clearResult();
                    }}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="contact-field contact-field-brief">
            <label htmlFor="contact-brief">What are you building?</label>
            <textarea
              ref={briefRef}
              id="contact-brief"
              name="brief"
              rows={4}
              placeholder="A few lines about the idea, the timeline, or the bit that’s keeping you up at night…"
              value={brief}
              onChange={(event) => {
                setBrief(event.target.value);
                clearResult();
                if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
              }}
              aria-invalid={errors.brief ? 'true' : undefined}
              aria-describedby={errors.brief ? 'contact-brief-error' : undefined}
            />
            {errors.brief && (
              <small className="field-error" id="contact-brief-error" role="alert">
                {errors.brief}
              </small>
            )}
          </div>

          <button
            type="submit"
            className={`contact-submit ${status === 'sending' ? 'is-sending' : ''}`.trim()}
            disabled={status === 'sending'}
            aria-busy={status === 'sending' ? 'true' : undefined}
          >
            <span>{status === 'sending' ? 'Sending your note…' : 'Send project note'}</span>
            <span className="contact-submit-arrow" aria-hidden="true">
              {status === 'sending' ? '···' : '→'}
            </span>
          </button>

          <p className="contact-fineprint">
            Your message goes straight to my inbox — no newsletters, no spam. Prefer plain email?{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>

          <div className="contact-status" aria-live="polite" ref={statusRef}>
            {status === 'sent' && (
              <div className="contact-drafted">
                <span className="contact-drafted-icon" aria-hidden="true">
                  <Check size={16} strokeWidth={3} />
                </span>
                <div>
                  <b>Message sent — thank you!</b>
                  <p>Your note is on its way to Ridho. I usually reply within one working day.</p>
                </div>
              </div>
            )}
            {status === 'error' && (
              <div className="contact-drafted is-error" role="alert">
                <span className="contact-drafted-icon" aria-hidden="true">
                  <AlertCircle size={16} strokeWidth={2.6} />
                </span>
                <div>
                  <b>Message not sent yet</b>
                  <p>{submitError}</p>
                  <div className="contact-drafted-actions">
                    <a className="mini-btn dark" href={mailtoHref}>
                      Email me directly
                    </a>
                    <button type="button" className="mini-btn" onClick={() => copyText(site.email, 'email')}>
                      {copied === 'email' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      {copied === 'email' ? 'Email copied' : 'Copy email'}
                    </button>
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() => copyText(`To: ${site.email}\nSubject: Project inquiry — ${projectType}\n\n${mailBody}`, 'message')}
                    >
                      {copied === 'message' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      {copied === 'message' ? 'Note copied' : 'Copy note'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </form>

        <div className="contact-meta">
          <span>
            <span className="status-dot" aria-hidden="true" /> {site.availability}
          </span>
          <span>Remote · working worldwide</span>
          <span>{site.replyTime}</span>
        </div>
      </div>
    </section>
  );
}
