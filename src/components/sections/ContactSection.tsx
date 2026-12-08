import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send, Sparkles, Clock, Globe, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../../hooks/useLanguage';
import { profileData } from '../../data/portfolioData';
import { useCursor } from '../../hooks/useCursor';
import { useMagnetic } from '../../hooks/useMagnetic';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Reveal, KineticWords } from '../interaction/Reveal';
import { CONTACT_EMAIL, WHATSAPP_URL, submitContactMessage } from '../../lib/contact';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'sent' | 'draft' | 'error'>('idle');
  const [draftHref, setDraftHref] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const submitRef = useMagnetic<HTMLButtonElement>(0.22);
  const emailRef = useMagnetic<HTMLButtonElement>(0.18);
  const { t } = useLanguage();
  const { setCursorType, resetCursor } = useCursor();
  const reducedMotion = useReducedMotion();

  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.name.trim()) {
      errs.name = t('contact.errNameRequired');
    } else if (formData.name.trim().length < 2) {
      errs.name = t('contact.errNameShort');
    }

    if (!formData.email.trim()) {
      errs.email = t('contact.errEmailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = t('contact.errEmailInvalid');
    }

    if (!formData.subject.trim()) {
      errs.subject = t('contact.errSubjectRequired');
    }

    if (!formData.message.trim()) {
      errs.message = t('contact.errMessageRequired');
    } else if (formData.message.trim().length < 10) {
      errs.message = t('contact.errMessageShort');
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitState('idle');

    const result = await submitContactMessage({ ...formData });
    setIsSubmitting(false);

    if (result.status === 'sent') {
      setSubmitState('sent');

      // Cinematic confirmation burst (skipped for reduced-motion users)
      if (!reducedMotion) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#c89b65', '#f5f2eb', '#d4cfc5', '#827e77'],
        });
      }

      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      return;
    }

    if (result.status === 'draft') {
      // Keep the entered message so "Back to form" does not lose it.
      setDraftHref(result.mailto);
      setSubmitState('draft');
      return;
    }

    setSubmitState('error');
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  // Live message metrics
  const charCount = formData.message.length;
  const wordCount = formData.message.trim() ? formData.message.trim().split(/\s+/).length : 0;

  return (
    <section
      id="contact"
      className="relative py-32 sm:py-48 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Kinetic Header */}
        <div className="space-y-4 mb-20 max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-widest uppercase text-[#c89b65] block">
              05 / {t('contact.label')}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#c89b65] animate-ping" />
          </div>
          <Reveal mode="clip">
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#f5f2eb] leading-[1.05]">
              {t('contact.title')}
            </h2>
          </Reveal>
          <Reveal mode="up" delay={0.15}>
            <p className="font-editorial-serif italic text-lg sm:text-xl text-[#827e77] max-w-2xl">
              {t('contact.subtitle')}
            </p>
          </Reveal>
        </div>

        {/* 2-Column Minimal Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column (5 Cols): Direct Endpoints, Availability & Channels */}
          <div className="lg:col-span-5 space-y-12">
            {/* Direct Email — magnetic one-click copy */}
            <Reveal mode="up">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#827e77] block">
                  {t('contact.directComm')}
                </span>
                <button
                  ref={emailRef}
                  onClick={copyEmailToClipboard}
                  onMouseEnter={() => setCursorType('pointer')}
                  onMouseLeave={resetCursor}
                  className="group text-left cursor-pointer focus:outline-none inline-block"
                  aria-label="Copy direct email address"
                >
                  <span className="font-editorial text-xl sm:text-2xl font-bold text-[#f5f2eb] group-hover:text-[#c89b65] transition-colors block">
                    {CONTACT_EMAIL}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#827e77] mt-1.5 group-hover:text-[#f5f2eb] transition-colors">
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#c89b65]" />
                        <span className="text-[#c89b65]">{t('contact.copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{t('contact.copyEmail')}</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </Reveal>

            {/* Studio Availability & Timezone */}
            <Reveal mode="up" delay={0.1}>
              <div className="space-y-3 border-t border-white/[0.06] pt-6">
                <span className="text-xs font-mono uppercase tracking-wider text-[#827e77] block">
                  {t('contact.studioStatus')}
                </span>
                <div className="space-y-1.5 text-xs font-mono text-[#d4cfc5]">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-[#c89b65]" />
                    <span>JAKARTA, ID [UTC+7 / WESTERN INDONESIA TIME]</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#c89b65]" />
                    <span>{t('contact.responseTime')}</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Social Media Links — staggered editorial rows */}
            <Reveal mode="up" delay={0.18}>
              <div className="space-y-4 border-t border-white/[0.06] pt-6">
                <span className="text-xs font-mono uppercase tracking-wider text-[#827e77] block">
                  {t('contact.channels')}
                </span>
                <div className="flex flex-col gap-2.5">
                  {profileData.socials.map((soc, i) => (
                    <Reveal key={soc.platform} mode="fade" delay={i * 0.07} duration={0.55}>
                      <a
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setCursorType('pointer')}
                        onMouseLeave={resetCursor}
                        className="inline-flex items-center justify-between w-full py-2 border-b border-white/[0.06] text-sm font-sans text-[#d4cfc5] hover:text-[#c89b65] transition-colors group cursor-pointer"
                      >
                        <span>{soc.platform}</span>
                        <span className="text-xs font-mono text-[#827e77] group-hover:text-[#c89b65] flex items-center gap-1">
                          <span>{soc.handle}</span>
                          <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      </a>
                    </Reveal>
                  ))}

                  {WHATSAPP_URL && (
                    <a
                      href={`${WHATSAPP_URL}?text=${encodeURIComponent(t('contact.whatsappText'))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setCursorType('pointer')}
                      onMouseLeave={resetCursor}
                      className="inline-flex items-center justify-between w-full py-2 border-b border-white/[0.06] text-sm font-sans text-[#d4cfc5] hover:text-[#c89b65] transition-colors group cursor-pointer"
                    >
                      <span>{t('contact.whatsapp')}</span>
                      <span className="text-xs font-mono text-[#827e77] group-hover:text-[#c89b65] flex items-center gap-1">
                        <span>{t('contact.whatsappHandle')}</span>
                        <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column (7 Cols): Clean Minimalist Contact Form */}
          <div className="lg:col-span-7">
            {submitState === 'sent' ? (
              <div className="py-16 space-y-4 border-l-2 border-[#c89b65] pl-8 bg-white/[0.02]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#c89b65] uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>TRANSMISSION CONFIRMED</span>
                </div>
                <h3 className="font-editorial text-3xl font-bold text-[#f5f2eb]">
                  {t('contact.sent')}
                </h3>
                <p className="text-sm font-sans text-[#827e77] max-w-md">
                  {t('contact.sentDetail')}
                </p>
                <button
                  onClick={() => setSubmitState('idle')}
                  onMouseEnter={() => setCursorType('pointer')}
                  onMouseLeave={resetCursor}
                  className="mt-6 text-xs font-mono text-[#c89b65] hover:underline cursor-pointer inline-block"
                >
                  {t('contact.sendAnother')}
                </button>
              </div>
            ) : submitState === 'draft' ? (
              <div className="py-16 space-y-4 border-l-2 border-[#c89b65] pl-8 bg-white/[0.02]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#c89b65] uppercase">
                  <Mail className="w-4 h-4" />
                  <span>{t('contact.draftReady')}</span>
                </div>
                <h3 className="font-editorial text-3xl font-bold text-[#f5f2eb]">
                  {t('contact.draftTitle')}
                </h3>
                <p className="text-sm font-sans text-[#827e77] max-w-md">
                  {t('contact.draftDetail')}
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <a
                    href={draftHref}
                    onMouseEnter={() => setCursorType('pointer')}
                    onMouseLeave={resetCursor}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#f5f2eb] text-[#070707] hover:bg-[#c89b65] transition-colors font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{t('contact.openDraft')}</span>
                  </a>
                  <button
                    onClick={() => setSubmitState('idle')}
                    onMouseEnter={() => setCursorType('pointer')}
                    onMouseLeave={resetCursor}
                    className="text-xs font-mono text-[#827e77] hover:text-[#f5f2eb] transition-colors cursor-pointer"
                  >
                    {t('contact.backToForm')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {submitState === 'error' && (
                  <div
                    role="alert"
                    className="p-4 border border-red-500/30 bg-red-500/[0.06] text-xs font-mono text-red-300"
                  >
                    {t('contact.sendError')}
                  </div>
                )}
                {/* Name */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono text-[#827e77]">
                    <label htmlFor="contact-name">{t('contact.name')}</label>
                    {errors.name && <span className="text-red-400">{errors.name}</span>}
                  </div>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => setCursorType('text')}
                    onBlur={resetCursor}
                    placeholder={t('contact.namePlaceholder')}
                    className="w-full py-2.5 bg-transparent border-b border-white/[0.12] focus:border-[#c89b65] text-base font-sans text-[#f5f2eb] placeholder-[#827e77]/40 transition-colors focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono text-[#827e77]">
                    <label htmlFor="contact-email">{t('contact.email')}</label>
                    {errors.email && <span className="text-red-400">{errors.email}</span>}
                  </div>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setCursorType('text')}
                    onBlur={resetCursor}
                    placeholder={t('contact.emailPlaceholder')}
                    className="w-full py-2.5 bg-transparent border-b border-white/[0.12] focus:border-[#c89b65] text-base font-sans text-[#f5f2eb] placeholder-[#827e77]/40 transition-colors focus:outline-none"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono text-[#827e77]">
                    <label htmlFor="contact-subject">{t('contact.subject')}</label>
                    {errors.subject && <span className="text-red-400">{errors.subject}</span>}
                  </div>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    onFocus={() => setCursorType('text')}
                    onBlur={resetCursor}
                    placeholder={t('contact.subjectPlaceholder')}
                    className="w-full py-2.5 bg-transparent border-b border-white/[0.12] focus:border-[#c89b65] text-base font-sans text-[#f5f2eb] placeholder-[#827e77]/40 transition-colors focus:outline-none"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono text-[#827e77]">
                    <label htmlFor="contact-message">{t('contact.message')}</label>
                    <div className="flex items-center gap-3">
                      {charCount > 0 && (
                        <span className="text-[10px] text-[#827e77]">
                          {wordCount} / {charCount}
                        </span>
                      )}
                      {errors.message && <span className="text-red-400">{errors.message}</span>}
                    </div>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setCursorType('text')}
                    onBlur={resetCursor}
                    placeholder={t('contact.messagePlaceholder')}
                    className="w-full py-2.5 bg-transparent border-b border-white/[0.12] focus:border-[#c89b65] text-base font-sans text-[#f5f2eb] placeholder-[#827e77]/40 transition-colors focus:outline-none resize-none"
                  />
                </div>

                {/* Submit Action — magnetic CTA */}
                <div className="pt-2">
                  <button
                    ref={submitRef}
                    type="submit"
                    disabled={isSubmitting}
                    onMouseEnter={() => setCursorType('pointer')}
                    onMouseLeave={resetCursor}
                    className="group relative inline-flex items-center gap-3 px-8 py-3.5 bg-[#f5f2eb] text-[#070707] hover:bg-[#c89b65] transition-colors cursor-pointer disabled:opacity-50 font-mono text-xs font-bold uppercase tracking-wider shadow-lg"
                  >
                    <span>{isSubmitting ? t('contact.sending') : t('contact.send')}</span>
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Cinematic Closing Statement — scroll-scrubbed kinetic type */}
        <div className="mt-32 sm:mt-44 border-t border-white/[0.06] pt-16 sm:pt-24 pb-4">
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#827e77] block mb-8">
            [END OF TRANSMISSION // {profileData.wordmark}]
          </span>
          <KineticWords
            text={t('contact.outro')}
            baseOpacity={0.1}
            className="font-editorial font-extrabold text-4xl sm:text-6xl lg:text-8xl tracking-[-0.03em] leading-[0.95] text-[#f5f2eb] uppercase"
          />
          <Reveal mode="fade" delay={0.2}>
            <div className="flex items-center gap-4 mt-12 text-xs font-mono text-[#827e77]">
              <span className="w-8 h-[1px] bg-[#c89b65]" />
              <span>{t('contact.outroSign')}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
