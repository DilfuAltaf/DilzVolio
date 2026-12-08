import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCursor } from '../../hooks/useCursor';
import { useMagnetic } from '../../hooks/useMagnetic';
import { profileData } from '../../data/portfolioData';
import { CONTACT_EMAIL, WHATSAPP_URL, submitContactMessage } from '../../lib/contact';
import confetti from 'canvas-confetti';
import { ArrowUpRight, Check, Copy, Send, Sparkles, Mail, ArrowUp } from 'lucide-react';

interface Scene06ContactProps {
  progress: number; // 0-1 local progress within this scene
}

const clamp = (v: number, min = 0, max = 1): number => Math.max(min, Math.min(max, v));
const phase = (p: number, start: number, end: number): number => clamp((p - start) / (end - start));
const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number): number => a + (b - a) * clamp(t);
const currentYear = new Date().getFullYear();

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Scene06Contact: React.FC<Scene06ContactProps> = ({ progress }) => {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { setCursorType, resetCursor } = useCursor();

  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'sent' | 'draft' | 'error'>('idle');
  const [draftHref, setDraftHref] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const submitBtnRef = useMagnetic<HTMLButtonElement>(0.2);

  const p = clamp(progress);

  // p1 (0 -> 0.35): Giant CONTACT typography zooms and stretches
  const p1 = phase(p, 0.0, 0.35);
  // Staggered entrance synced with the expanding aperture reveal
  const pEnter = smoothstep(0.0, 0.30, p);
  const pEnterStagger = smoothstep(0.08, 0.38, p);

  // Big Typography transform
  const bigTypeScale = reducedMotion ? 1 : lerp(1.08, 0.96, p1);
  const bigTypeLetterSpacing = reducedMotion ? 0.04 : lerp(0.03, 0.12, p1);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = t('contact.errNameRequired');
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = t('contact.errEmailInvalid');
    }
    if (!formData.subject.trim()) errs.subject = t('contact.errSubjectRequired');
    if (!formData.message.trim() || formData.message.trim().length < 10) {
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
      if (!reducedMotion) {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#d4f522', '#2563eb', '#f54922', '#f5f2eb'],
        });
      }
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      return;
    }

    if (result.status === 'draft') {
      setDraftHref(result.mailto);
      setSubmitState('draft');
      return;
    }

    setSubmitState('error');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="relative w-full h-dvh overflow-hidden select-none bg-[#f5f0e8] text-[#0a0a0a] flex flex-col justify-between gap-2.5 sm:gap-5 pt-[68px] sm:pt-20 md:pt-24 pb-16 sm:pb-10 lg:pb-12 px-5 sm:px-10 md:pl-20 md:pr-12 lg:pl-28 lg:pr-16"
    >
      {/* ── Massive Background Transforming Geometric Polygon (Warm off-white scene) ── */}
      <div
        className="absolute -right-20 -bottom-20 pointer-events-none opacity-10 z-0"
        style={{
          transform: `rotate(${p * 180}deg) scale(${lerp(0.8, 1.4, p)})`,
          willChange: 'transform',
        }}
      >
        <svg width="600" height="600" viewBox="0 0 600 600" fill="none">
          <polygon points="300,50 550,480 50,480" stroke="#0a0a0a" strokeWidth="2" />
          <circle cx="300" cy="300" r="220" stroke="#0a0a0a" strokeWidth="1" strokeDasharray="6 8" />
          <polygon points="300,120 480,440 120,440" stroke="#f54922" strokeWidth="1.5" />
        </svg>
      </div>

      {/* ── Top Bar: Cinematic Scene Index ── */}
      <div
        className="relative z-10 flex items-center justify-between gap-2 border-b border-[#0a0a0a]/15 pb-3 sm:pb-4 shrink-0"
        style={{
          opacity: reducedMotion ? 1 : pEnter,
          transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - pEnter) * -14}px, 0)`,
          willChange: 'transform, opacity',
        }}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#f54922] font-bold">
            06 // {t('contact.label')}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#f54922] animate-ping" />
        </div>
        <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-mono text-[#0a0a0a]/60">
          <span>JAKARTA [UTC+7]</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">AVAILABLE FOR SELECT COMMISSIONS</span>
        </div>
      </div>

      {/* ── Middle: Grand Typographic Composition & Contact Interactive Terminal ── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-6 lg:gap-12 items-center my-auto w-full py-0.5 sm:py-2">
        {/* Left Column (5 cols): Monumental Typography & Direct Endpoints */}
        <div
          className="lg:col-span-5 flex flex-col space-y-2.5 sm:space-y-6"
          style={{
            opacity: reducedMotion ? 1 : pEnter,
            transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - pEnter) * 24}px, 0)`,
            willChange: 'transform, opacity',
          }}
        >
          <div className="space-y-1.5 sm:space-y-2">
            <h2
              className="font-editorial text-[clamp(2.25rem,10vw,5.5rem)] font-black uppercase tracking-tight text-[#0a0a0a] leading-[0.88]"
              style={{
                transform: `scale(${bigTypeScale})`,
                letterSpacing: `${bigTypeLetterSpacing}em`,
                transformOrigin: 'left center',
                willChange: 'transform',
              }}
            >
              CONTACT
            </h2>
            <p className="font-editorial-serif italic text-base sm:text-2xl text-[#0a0a0a]/80 font-normal pt-1 sm:pt-2">
              "{t('contact.title')}"
            </p>
          </div>

          {/* Magnetic Email Copy Block */}
          <div className="p-4 rounded-lg bg-[#0a0a0a]/5 border border-[#0a0a0a]/10 space-y-1.5">
            <span className="font-mono text-[10px] uppercase text-[#0a0a0a]/60 tracking-wider block">
              {t('contact.directComm')}
            </span>
            <button
              onClick={copyEmail}
              onMouseEnter={() => setCursorType('pointer')}
              onMouseLeave={resetCursor}
              className="group flex items-center justify-between w-full text-left cursor-pointer"
            >
              <span className="font-editorial text-xl sm:text-2xl font-bold text-[#0a0a0a] group-hover:text-[#f54922] transition-colors truncate">
                {CONTACT_EMAIL}
              </span>
              <span className="flex items-center gap-1 text-xs font-mono text-[#0a0a0a]/70 group-hover:text-[#f54922] transition-colors shrink-0 ml-2">
                {copiedEmail ? <Check className="w-4 h-4 text-[#f54922]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? t('contact.copied') : t('contact.copyEmail')}</span>
              </span>
            </button>
          </div>

          {/* Social Media Link Grid */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {profileData.socials.map((soc) => (
              <a
                key={soc.platform}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursorType('pointer')}
                onMouseLeave={resetCursor}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#0a0a0a]/5 hover:bg-[#0a0a0a] hover:text-[#f5f0e8] transition-colors border border-[#0a0a0a]/10 text-xs font-mono"
              >
                <span>{soc.platform}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            ))}

            {WHATSAPP_URL && (
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(t('contact.whatsappText'))}`}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursorType('pointer')}
                onMouseLeave={resetCursor}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#0a0a0a]/5 hover:bg-[#0a0a0a] hover:text-[#f5f0e8] transition-colors border border-[#0a0a0a]/10 text-xs font-mono"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            )}
          </div>
        </div>

        {/* Right Column (7 cols): Full Interactive Transmission Form */}
        <div
          className="lg:col-span-7"
          style={{
            opacity: reducedMotion ? 1 : pEnterStagger,
            transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - pEnterStagger) * 28}px, 0)`,
            willChange: 'transform, opacity',
          }}
        >
          <div className="p-3.5 sm:p-8 rounded-xl bg-[#ebe5db]/70 border border-[#0a0a0a]/15 shadow-xl">
            {submitState === 'sent' ? (
              <div className="py-12 space-y-4 border-l-2 border-[#f54922] pl-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#f54922] uppercase font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>TRANSMISSION CONFIRMED</span>
                </div>
                <h3 className="font-editorial text-3xl font-extrabold text-[#0a0a0a]">
                  {t('contact.sent')}
                </h3>
                <p className="text-sm font-sans text-[#0a0a0a]/70 max-w-md">
                  {t('contact.sentDetail')}
                </p>
                <button
                  onClick={() => setSubmitState('idle')}
                  onMouseEnter={() => setCursorType('pointer')}
                  onMouseLeave={resetCursor}
                  className="mt-4 text-xs font-mono text-[#f54922] hover:underline cursor-pointer font-bold uppercase tracking-wider"
                >
                  {t('contact.sendAnother')}
                </button>
              </div>
            ) : submitState === 'draft' ? (
              <div className="py-12 space-y-4 border-l-2 border-[#f54922] pl-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#f54922] uppercase font-bold">
                  <Mail className="w-4 h-4" />
                  <span>{t('contact.draftReady')}</span>
                </div>
                <h3 className="font-editorial text-3xl font-extrabold text-[#0a0a0a]">
                  {t('contact.draftTitle')}
                </h3>
                <p className="text-sm font-sans text-[#0a0a0a]/70 max-w-md">
                  {t('contact.draftDetail')}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={draftHref}
                    onMouseEnter={() => setCursorType('pointer')}
                    onMouseLeave={resetCursor}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#0a0a0a] text-[#f5f0e8] hover:bg-[#f54922] transition-colors font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{t('contact.openDraft')}</span>
                  </a>
                  <button
                    onClick={() => setSubmitState('idle')}
                    onMouseEnter={() => setCursorType('pointer')}
                    onMouseLeave={resetCursor}
                    className="text-xs font-mono text-[#0a0a0a]/60 hover:text-[#0a0a0a] transition-colors cursor-pointer"
                  >
                    {t('contact.backToForm')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {submitState === 'error' && (
                  <div className="p-3 border border-red-500/40 bg-red-500/10 text-xs font-mono text-red-700">
                    {t('contact.sendError')}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs font-mono text-[#0a0a0a]/70">
                      <label htmlFor="cinematic-name">{t('contact.name')}</label>
                      {errors.name && <span className="text-red-500">{errors.name}</span>}
                    </div>
                    <input
                      id="cinematic-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setCursorType('text')}
                      onBlur={resetCursor}
                      placeholder={t('contact.namePlaceholder')}
                      className="w-full py-2 bg-transparent border-b border-[#0a0a0a]/20 focus:border-[#f54922] text-sm font-sans text-[#0a0a0a] placeholder-[#0a0a0a]/30 transition-colors focus:outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs font-mono text-[#0a0a0a]/70">
                      <label htmlFor="cinematic-email">{t('contact.email')}</label>
                      {errors.email && <span className="text-red-500">{errors.email}</span>}
                    </div>
                    <input
                      id="cinematic-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onFocus={() => setCursorType('text')}
                      onBlur={resetCursor}
                      placeholder={t('contact.emailPlaceholder')}
                      className="w-full py-2 bg-transparent border-b border-[#0a0a0a]/20 focus:border-[#f54922] text-sm font-sans text-[#0a0a0a] placeholder-[#0a0a0a]/30 transition-colors focus:outline-none"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-mono text-[#0a0a0a]/70">
                    <label htmlFor="cinematic-subject">{t('contact.subject')}</label>
                    {errors.subject && <span className="text-red-500">{errors.subject}</span>}
                  </div>
                  <input
                    id="cinematic-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    onFocus={() => setCursorType('text')}
                    onBlur={resetCursor}
                    placeholder={t('contact.subjectPlaceholder')}
                    className="w-full py-2 bg-transparent border-b border-[#0a0a0a]/20 focus:border-[#f54922] text-sm font-sans text-[#0a0a0a] placeholder-[#0a0a0a]/30 transition-colors focus:outline-none"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-mono text-[#0a0a0a]/70">
                    <label htmlFor="cinematic-message">{t('contact.message')}</label>
                    {errors.message && <span className="text-red-500">{errors.message}</span>}
                  </div>
                  <textarea
                    id="cinematic-message"
                    rows={2}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setCursorType('text')}
                    onBlur={resetCursor}
                    placeholder={t('contact.messagePlaceholder')}
                    className="w-full py-2 bg-transparent border-b border-[#0a0a0a]/20 focus:border-[#f54922] text-sm font-sans text-[#0a0a0a] placeholder-[#0a0a0a]/30 transition-colors focus:outline-none resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    ref={submitBtnRef}
                    type="submit"
                    disabled={isSubmitting}
                    onMouseEnter={() => setCursorType('pointer')}
                    onMouseLeave={resetCursor}
                    className="inline-flex items-center gap-2 px-8 py-3 rounded bg-[#0a0a0a] text-[#f5f0e8] hover:bg-[#f54922] transition-colors cursor-pointer disabled:opacity-50 font-mono text-xs font-bold uppercase tracking-wider shadow-lg"
                  >
                    <span>{isSubmitting ? t('contact.sending') : t('contact.send')}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom Section: Final Film Credits / Colophon ── */}
      <div
        className="relative z-10 w-full pt-3 sm:pt-4 border-t border-[#0a0a0a]/15 flex items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-[#0a0a0a]/60 pr-14 sm:pr-0 shrink-0"
        style={{
          opacity: reducedMotion ? 1 : pEnterStagger,
          transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - pEnterStagger) * 14}px, 0)`,
          willChange: 'transform, opacity',
        }}
      >
        <div className="truncate">
          <span className="font-bold text-[#0a0a0a]">DILFU</span>
          <span> · </span>
          <span>© {currentYear}</span>
        </div>

        <button
          onClick={scrollToTop}
          onMouseEnter={() => setCursorType('pointer')}
          onMouseLeave={resetCursor}
          className="min-h-[40px] flex items-center gap-1.5 hover:text-[#0a0a0a] transition-colors cursor-pointer font-bold shrink-0"
        >
          <span className="hidden sm:inline">RETURN TO BEGINNING</span>
          <span className="sm:hidden">TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#f54922]" />
        </button>
      </div>
    </section>
  );
};

export default Scene06Contact;
