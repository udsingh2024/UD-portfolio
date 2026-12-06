import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Download, Phone, Send } from 'lucide-react';
import { SocialLinks } from '../components/SocialLinks';
import { siteConfig } from '../data/siteConfig';
import { applyMagneticMove, resetMagneticMove } from '../lib/motion/magnetic';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const validate = (): string | null => {
    if (!form.name.trim()) return 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) return 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      return 'Please write a message of at least 10 characters.';
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    if (siteConfig.contact.formEndpoint) {
      try {
        setSubmitting(true);
        const res = await fetch(siteConfig.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatusMessage('Message delivered successfully.');
        setForm(INITIAL_FORM);
      } catch {
        setError('Unable to reach the configured form endpoint. Please use direct email.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const mailtoSubject = encodeURIComponent(`[UD Portfolio] ${form.subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatusMessage(
      `Opened your email client addressed to ${siteConfig.contact.email} (mailto fallback active — no backend form server is currently configured).`
    );
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#F4F5F7] border-t border-[#111111]/8"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 space-y-12">
        <div className="space-y-3 max-w-3xl">
          <span className="dj-pill inline-block rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold text-[#111111]">
            {siteConfig.contact.eyebrow}
          </span>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.3rem)] font-extrabold leading-[1] tracking-[-0.04em] text-[#111111]">
            Have an idea?{' '}
            <span className="inline-block rounded-full bg-[#2557FF] text-white px-5 py-0.5">
              Let&apos;s make it real.
            </span>
          </h2>
          <p className="text-base text-[#52524E]">{siteConfig.contact.personalMessage}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="dj-card rounded-[26px] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#76767a]">
                  Direct Email
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="dj-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-[#111111] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[#2557FF]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                onMouseMove={(e) => applyMagneticMove(e, 0.16)}
                onMouseLeave={resetMagneticMove}
                className="group dj-pill flex items-center justify-between gap-3 rounded-2xl bg-[#111111] hover:bg-[#2557FF] text-white px-5 py-4 will-change-transform"
              >
                <span className="font-display text-base sm:text-lg font-bold truncate">
                  {siteConfig.contact.email}
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-mono font-medium text-[#111111] hover:text-[#2557FF]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{siteConfig.contact.phone}</span>
                </a>

                <a
                  href={siteConfig.resume.url}
                  download={siteConfig.resume.fileName}
                  className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#111111] underline underline-offset-4 hover:text-[#2557FF]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="dj-card rounded-[26px] p-6 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#76767a]">
                Profiles
              </p>
              <SocialLinks />
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="dj-card rounded-[28px] p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#111111]/8">
                <h3 className="font-display text-xl font-extrabold text-[#111111]">
                  Send a Message
                </h3>
                <span className="rounded-full bg-[#F4F5F7] px-3 py-1 font-mono text-[11px] text-[#6E6E73]">
                  {siteConfig.contact.formEndpoint ? 'Direct API' : 'Mailto Fallback'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="ud-name" className="block font-mono text-xs text-[#6E6E73]">
                    Name
                  </label>
                  <input
                    id="ud-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#F8F8FA] border border-[#111111]/12 focus:border-[#2557FF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#98989E] outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ud-email" className="block font-mono text-xs text-[#6E6E73]">
                    Email
                  </label>
                  <input
                    id="ud-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#F8F8FA] border border-[#111111]/12 focus:border-[#2557FF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#98989E] outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ud-subject" className="block font-mono text-xs text-[#6E6E73]">
                  Subject
                </label>
                <input
                  id="ud-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Software internship, freelance build, or collaboration"
                  className="w-full rounded-xl bg-[#F8F8FA] border border-[#111111]/12 focus:border-[#2557FF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#98989E] outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ud-message" className="block font-mono text-xs text-[#6E6E73]">
                  Message
                </label>
                <textarea
                  id="ud-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share what you're building..."
                  className="w-full rounded-xl bg-[#F8F8FA] border border-[#111111]/12 focus:border-[#2557FF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#98989E] outline-none resize-y"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700"
                >
                  {error}
                </p>
              )}

              {statusMessage && (
                <p
                  role="status"
                  className="rounded-xl bg-[#2557FF]/10 border border-[#2557FF]/25 px-4 py-2.5 text-xs text-[#2557FF]"
                >
                  {statusMessage}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#76767a] max-w-sm">
                  Validates inputs locally and opens a pre-filled{' '}
                  <span className="text-[#111111] font-medium">mailto:</span> draft.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  onMouseMove={(e) => applyMagneticMove(e, 0.2)}
                  onMouseLeave={resetMagneticMove}
                  className="dj-pill inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#2557FF] disabled:opacity-60 px-6 py-3 text-sm font-semibold text-white cursor-pointer"
                >
                  <span>{submitting ? 'Sending…' : 'Send Message'}</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
