import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Instagram,
  Layers,
  Loader2,
  Mail,
  Menu,
  MessageCircle,
  Monitor,
  X,
} from 'lucide-react';
import { FaqSection } from './components/FaqSection';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { PortfolioProject } from './data/portfolio';
import { LANGUAGES, Language, TRANSLATIONS } from './i18n/translations';

const TARGET_EMAIL = 'contact.webnora@gmail.com';
const STORAGE_LANG_KEY = 'webnora_lang';

const SERVICE_ICONS = [Monitor, Code2, Layers];

interface FormValues {
  name: string;
  email: string;
  messenger: string;
  company: string;
  type: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  messenger?: string;
  type?: string;
  message?: string;
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY) as Language | null;
    if (saved && saved in TRANSLATIONS) return saved;
  } catch {
    // ignore storage access issues
  }
  return 'en';
}

function LogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="webnora-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="#171D38" />
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="17.5"
        fill="none"
        stroke="rgba(124,140,200,0.35)"
        strokeWidth="1.5"
      />
      <path
        d="M12 20l8 26 12-18 12 18 8-26"
        fill="none"
        stroke="url(#webnora-grad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    messenger: '',
    company: '',
    type: '',
    message: '',
  });
  const [preferredChannelIndex, setPreferredChannelIndex] = useState<number>(0);
  const messengerInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'ok' | 'error';
    text: string;
    gmailUrl?: string;
    mailtoUrl?: string;
    copyText?: string;
  } | null>(null);

  const t = TRANSLATIONS[language];

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ] as const;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language, t.meta.title]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'portfolio', 'about', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!('IntersectionObserver' in window) || elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    setErrors({});
    setStatusMessage(null);
  };

  const validateField = (
    field: keyof FormValues,
    value: string,
    channelIdx = preferredChannelIndex
  ): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name' && !trimmed) return t.contact.errName;
    if (field === 'email') {
      if (!trimmed) return t.contact.errEmailRequired;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return t.contact.errEmailInvalid;
      }
    }
    if (field === 'messenger' && channelIdx === 2 && !trimmed) {
      return t.contact.errMessenger;
    }
    if (field === 'type' && !trimmed) return t.contact.errType;
    if (field === 'message') {
      if (!trimmed) return t.contact.errMessageRequired;
      if (trimmed.length < 10) return t.contact.errMessageShort;
    }
    return undefined;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      const nextErr = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const buildEmailLinks = (formValues: FormValues) => {
    const preferredReply =
      t.contact.preferredChannelOptions[preferredChannelIndex] ??
      t.contact.preferredChannelOptions[0];
    const subject = `${t.contact.subjectPrefix} — ${formValues.name.trim()}`;
    const bodyLines = [
      `Name: ${formValues.name.trim()}`,
      `Email: ${formValues.email.trim()}`,
      ...(preferredChannelIndex === 2 && formValues.messenger.trim()
        ? [`Telegram / WhatsApp: ${formValues.messenger.trim()}`]
        : []),
      `Business / Company: ${formValues.company.trim() || '—'}`,
      `Project Type: ${formValues.type}`,
      `Preferred Reply: ${preferredReply}`,
      `Language: ${language.toUpperCase()}`,
      '',
      formValues.message.trim(),
    ];
    const body = bodyLines.join('\n');

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      TARGET_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    return { subject, body, preferredReply, gmailUrl, mailtoUrl };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const nextErrors: FormErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      messenger: validateField('messenger', values.messenger),
      type: validateField('type', values.type),
      message: validateField('message', values.message),
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    setErrors(nextErrors);

    if (hasError) {
      setStatusMessage({
        type: 'error',
        text: t.contact.errFixFields,
      });
      return;
    }

    const { subject, body, preferredReply, gmailUrl, mailtoUrl } = buildEmailLinks(values);
    setCopied(false);
    setIsSending(true);

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      messenger: preferredChannelIndex === 2 ? values.messenger.trim() : '',
      company: values.company.trim() || '—',
      type: values.type,
      preferredReply,
      language: language.toUpperCase(),
      message: values.message.trim(),
    };

    const resetForm = () => {
      setValues({
        name: '',
        email: '',
        messenger: '',
        company: '',
        type: '',
        message: '',
      });
      setErrors({});
    };

    let autoSent = false;
    const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();

    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 6000);

      try {
        if (web3Key) {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            signal: controller.signal,
            body: JSON.stringify({
              access_key: web3Key,
              subject,
              from_name: payload.name,
              replyto: payload.email,
              ...payload,
            }),
          });
          if (res.ok) {
            const data = (await res.json()) as { success?: boolean };
            if (data.success) autoSent = true;
          }
        } else {
          // On Cloudflare Pages (*.pages.dev or custom domain), functions/api/contact.ts handles /api/contact automatically
          const host = window.location.hostname;
          const hasCloudflareFunctionsHost =
            host !== 'localhost' && host !== '127.0.0.1' && !host.endsWith('.run.app');
          if (hasCloudflareFunctionsHost) {
            const res = await fetch('/api/contact', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              signal: controller.signal,
              body: JSON.stringify(payload),
            });
            const ct = res.headers.get('content-type') || '';
            if (res.ok && ct.includes('application/json')) {
              const data = (await res.json()) as { ok?: boolean };
              if (data.ok) autoSent = true;
            }
          }
        }
      } finally {
        window.clearTimeout(timer);
      }
    } catch {
      // Fall back cleanly to instant one-click Gmail/Email/Copy links below
    } finally {
      setIsSending(false);
    }

    if (autoSent) {
      resetForm();
      setStatusMessage({
        type: 'ok',
        text: t.contact.sentAutoText,
      });
      return;
    }

    setStatusMessage({
      type: 'ok',
      text: t.contact.successText,
      gmailUrl,
      mailtoUrl,
      copyText: `To: ${TARGET_EMAIL}\nSubject: ${subject}\n\n${body}`,
    });
  };

  const handleCopyMessage = async (text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
        return;
      }
    } catch {
      // Fallback below when Clipboard API is restricted inside iframe
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="relative min-h-screen bg-[#11152B] text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#3B82F6] focus:text-white focus:font-semibold"
      >
        {t.nav.skip}
      </a>

      {/* Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(900px 600px at 85% -10%, rgba(124,58,237,0.22), transparent 60%), radial-gradient(800px 600px at -10% 30%, rgba(59,130,246,0.14), transparent 60%), #11152B',
        }}
      />

      {/* Sticky 3-Zone Top Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 border-b transition-colors duration-300 ${
          scrolled
            ? 'bg-[#11152B]/80 backdrop-blur-md border-[#7C8CC8]/20'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="mx-auto w-[min(1180px,calc(100%-40px))] h-[72px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#home"
            aria-label="WEBNORA"
            className="inline-flex items-center gap-2.5 font-extrabold tracking-[0.14em] text-[17px] whitespace-nowrap shrink-0"
          >
            <LogoMark className="w-8 h-8 shrink-0" />
            <span>
              WEB<span className="text-[#3B82F6]">NORA</span>
            </span>
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1.5 text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-white' : 'text-[#A8B1CC] hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <LanguageSwitcher
              language={language}
              onChange={handleLanguageChange}
              label={t.nav.languageLabel}
            />

            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white text-sm font-bold whitespace-nowrap shrink-0 shadow-[0_10px_28px_-10px_rgba(124,58,237,0.75)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className="md:hidden w-11 h-11 rounded-xl border border-[#7C8CC8]/25 flex items-center justify-center text-white"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#11152B]/98 backdrop-blur-lg border-b border-[#7C8CC8]/20 px-5 pb-6 pt-2">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-lg font-bold border-b border-[#7C8CC8]/15 text-white"
                >
                  {link.label}
                </a>
              ))}

              <div className="py-4 border-b border-[#7C8CC8]/15">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#A8B1CC] mb-2.5">
                  {t.nav.languageLabel}
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {LANGUAGES.map((item) => {
                    const active = item.code === language;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => handleLanguageChange(item.code)}
                        className={`min-h-[40px] rounded-xl text-xs font-bold border transition-colors ${
                          active
                            ? 'bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] border-transparent text-white'
                            : 'bg-white/[0.03] border-[#7C8CC8]/25 text-[#A8B1CC]'
                        }`}
                      >
                        {item.short}
                      </button>
                    );
                  })}
                </div>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-5 inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white font-bold"
              >
                {t.nav.cta}
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="main">
        {/* HERO */}
        <section
          id="home"
          className="relative min-h-[100svh] flex items-center pt-32 pb-20 overflow-hidden"
        >
          <div className="hero-grid-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
          <div className="relative mx-auto w-[min(1180px,calc(100%-40px))] grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#A8B1CC]">
                {t.hero.eyebrow}
              </p>

              <h1 className="mt-6 text-[clamp(2.4rem,5.2vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-balance">
                {t.hero.titleStart}{' '}
                <span className="grad-text">{t.hero.titleAccent1}</span>
                <br />
                {t.hero.titleMid}{' '}
                <span className="grad-text">{t.hero.titleAccent2}</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#A8B1CC] max-w-xl leading-relaxed">
                {t.hero.lead}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white text-[15px] font-bold whitespace-nowrap shrink-0 shadow-[0_12px_32px_-10px_rgba(124,58,237,0.75)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-full border border-[#7C8CC8]/25 bg-white/[0.03] text-white text-[15px] font-bold whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/10"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>

              <div
                className="mt-14 hidden sm:flex items-center gap-3.5 text-xs font-bold tracking-[0.2em] text-[#A8B1CC]"
                aria-hidden="true"
              >
                <div className="w-6 h-9 rounded-full border border-[#A8B1CC]/70 relative">
                  <span className="animate-wheel absolute left-1/2 top-1.5 w-[3px] h-[7px] -ml-[1.5px] rounded-full bg-[#3B82F6]" />
                </div>
                <span>{t.hero.scroll}</span>
              </div>
            </div>

            {/* Layered studio visual */}
            <div className="relative h-[420px] sm:h-[520px] w-full max-w-[520px] mx-auto" aria-hidden="true">
              <div className="absolute w-72 h-72 rounded-full bg-[#3B82F6]/45 blur-[64px] top-6 right-8" />
              <div className="absolute w-72 h-72 rounded-full bg-[#7C3AED]/50 blur-[64px] bottom-4 left-4" />

              <div className="animate-float-main absolute top-20 left-1/2 -translate-x-1/2 w-[min(360px,88%)] h-[290px] rounded-[20px] p-4 border border-white/15 bg-gradient-to-br from-white/10 to-white/[0.03] backdrop-blur-md shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]">
                <div className="flex gap-1.5 mb-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                </div>
                <div className="h-2.5 w-[55%] rounded-md bg-white/15 mb-2.5" />
                <div className="h-2.5 w-[80%] rounded-md bg-white/10 mb-3.5" />
                <div className="h-24 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] mb-3.5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.35),transparent_50%)]" />
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="h-14 rounded-xl bg-white/[0.08] border border-white/10" />
                  <div className="h-14 rounded-xl bg-white/[0.08] border border-white/10" />
                  <div className="h-14 rounded-xl bg-white/[0.08] border border-white/10" />
                </div>
              </div>

              <div className="animate-float-chip absolute top-4 right-0 rounded-2xl px-4 py-3 border border-white/15 bg-gradient-to-br from-white/10 to-white/[0.03] backdrop-blur-md shadow-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="block text-[11px] text-[#A8B1CC] leading-tight">
                    {t.hero.cardResponsive}
                  </span>
                  <strong className="text-xs sm:text-sm font-bold text-white">
                    {t.hero.cardDevices}
                  </strong>
                </div>
              </div>

              <div className="animate-float-stat absolute bottom-12 right-0 w-44 rounded-2xl p-4 border border-white/15 bg-gradient-to-br from-white/10 to-white/[0.03] backdrop-blur-md shadow-xl">
                <span className="text-xs font-semibold text-[#A8B1CC]">
                  {t.hero.cardPerformance}
                </span>
                <div className="flex items-end gap-1.5 h-14 mt-2.5">
                  <span className="flex-1 h-[35%] rounded-t bg-gradient-to-b from-[#3B82F6] to-[#7C3AED]" />
                  <span className="flex-1 h-[55%] rounded-t bg-gradient-to-b from-[#3B82F6] to-[#7C3AED]" />
                  <span className="flex-1 h-[45%] rounded-t bg-gradient-to-b from-[#3B82F6] to-[#7C3AED]" />
                  <span className="flex-1 h-[78%] rounded-t bg-gradient-to-b from-[#3B82F6] to-[#7C3AED]" />
                  <span className="flex-1 h-full rounded-t bg-gradient-to-b from-[#3B82F6] to-[#7C3AED]" />
                </div>
              </div>

              <div className="animate-float-pal absolute bottom-2 left-0 rounded-2xl p-3.5 border border-white/15 bg-gradient-to-br from-white/10 to-white/[0.03] backdrop-blur-md shadow-xl flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#11152B] border border-white/25" />
                <span className="w-7 h-7 rounded-full bg-[#3B82F6]" />
                <span className="w-7 h-7 rounded-full bg-[#7C3AED]" />
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-24 md:py-32">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#3B82F6] mb-4">
                {t.services.kicker}
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                {t.services.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#A8B1CC]">
                {t.services.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.services.items.map((service, index) => {
                const Icon = SERVICE_ICONS[index] ?? Monitor;
                return (
                  <article
                    key={service.title}
                    className="group relative rounded-[22px] bg-gradient-to-b from-[#1C2342] to-[#1C2342]/60 border border-[#7C8CC8]/20 p-8 sm:p-9 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7C5CED]/50 hover:shadow-[0_30px_60px_-28px_rgba(59,100,246,0.5)]"
                  >
                    <div className="absolute top-0 left-7 right-7 h-0.5 bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] opacity-60 transition-all duration-300 group-hover:left-0 group-hover:right-0 group-hover:opacity-100" />
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#3B82F6]/10 border border-[#3B82F6]/30 mb-7">
                      <Icon className="w-7 h-7 text-[#60A5FA]" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-[15px] text-[#A8B1CC] leading-relaxed">
                      {service.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <PortfolioSection
          onSelectProject={setSelectedProject}
          t={t.portfolio}
        />

        {/* STUDIO PROOF & CHANNELS */}
        <section aria-label="Studio highlights" className="pb-16 pt-4">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
            <div className="rounded-[24px] border border-[#7C8CC8]/20 bg-[#171D38]/70 px-6 py-8 sm:px-10 sm:py-9">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {t.proof.items.map((item) => (
                  <div key={item.label}>
                    <div className="text-3xl sm:text-4xl font-extrabold tabular-nums grad-text">
                      {item.value}
                    </div>
                    <div className="mt-1.5 text-sm sm:text-base font-bold text-white">
                      {item.label}
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-[#A8B1CC]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-7 pt-6 border-t border-[#7C8CC8]/15 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="https://www.instagram.com/webnora.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#cbd3ea] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>{t.proof.instagramLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#A8B1CC]" aria-hidden="true" />
                </a>
                <span className="text-xs font-semibold tracking-wider uppercase text-[#A8B1CC]">
                  webnora.info
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* WHY WEBNORA */}
        <section id="why" className="py-24 md:py-32">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#3B82F6] mb-4">
                {t.why.kicker}
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                {t.why.titleStart}{' '}
                <span className="grad-text">{t.why.titleAccent}</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#A8B1CC]">
                {t.why.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {t.why.items.map((item) => (
                <div
                  key={item.num}
                  className="rounded-[20px] p-7 bg-[#1C2342]/60 border border-[#7C8CC8]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/50 hover:bg-[#1C2342]/90"
                >
                  <span className="block text-xs font-extrabold tracking-[0.14em] tabular-nums grad-text mb-4">
                    {item.num}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-[15px] text-[#A8B1CC] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section
          id="process"
          className="py-24 md:py-32 bg-gradient-to-b from-transparent via-[#171D38]/75 to-transparent"
        >
          <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#3B82F6] mb-4">
                {t.process.kicker}
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                {t.process.titleStart}{' '}
                <span className="grad-text">{t.process.titleAccent}</span>
              </h2>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[29px] left-[8%] right-[8%] h-0.5 bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] opacity-35"
              />
              {t.process.steps.map((step) => (
                <div key={step.num} className="relative text-center px-2">
                  <div className="relative z-10 w-[60px] h-[60px] mx-auto mb-6 rounded-full p-[2px] bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] shadow-[0_0_28px_-4px_rgba(124,58,237,0.6)]">
                    <div className="w-full h-full rounded-full bg-[#11152B] flex items-center justify-center font-extrabold text-base tabular-nums text-white">
                      {step.num}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-[15px] text-[#A8B1CC] max-w-[240px] mx-auto leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24 md:py-32">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div
              aria-hidden="true"
              className="relative aspect-square max-w-[440px] w-full mx-auto lg:mx-0 rounded-[34px] border border-[#7C8CC8]/20 bg-gradient-to-br from-[#1C2342] to-[#171D38] overflow-hidden flex items-center justify-center"
            >
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(124,140,200,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,140,200,0.1) 1px, transparent 1px)',
                  backgroundSize: '38px 38px',
                }}
              />
              <div className="absolute w-52 h-52 rounded-full bg-[#7C3AED]/45 blur-[50px] -top-10 -right-10" />
              <div className="absolute w-48 h-48 rounded-full bg-[#3B82F6]/40 blur-[50px] -bottom-10 -left-8" />
              <svg
                viewBox="0 0 64 64"
                className="relative w-[44%] drop-shadow-[0_0_28px_rgba(124,58,237,0.6)]"
              >
                <path
                  d="M10 18l9 28 13-20 13 20 9-28"
                  fill="none"
                  stroke="url(#webnora-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#3B82F6] mb-4">
                {t.about.kicker}
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                {t.about.titleStart}{' '}
                <span className="grad-text">{t.about.titleAccent}</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#A8B1CC] leading-relaxed">
                {t.about.p1}
              </p>
              <p className="mt-5 text-base sm:text-lg text-[#A8B1CC] leading-relaxed">
                {t.about.p2}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FaqSection t={t.faq} />

        {/* CONTACT */}
        <section id="contact" className="pt-8 pb-24 md:pb-32">
          <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
            <div
              className="rounded-[32px] border border-[#7C8CC8]/20 p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14"
              style={{
                background:
                  'radial-gradient(700px 400px at 100% 0%, rgba(124,58,237,0.25), transparent 60%), radial-gradient(600px 400px at 0% 100%, rgba(59,130,246,0.18), transparent 60%), #1C2342',
              }}
            >
              <div>
                <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#3B82F6] mb-4">
                  {t.contact.kicker}
                </p>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                  {t.contact.titleStart}{' '}
                  <span className="grad-text">{t.contact.titleAccent}</span>
                </h2>
                <p className="mt-5 text-base sm:text-lg text-[#A8B1CC] leading-relaxed">
                  {t.contact.lead}
                </p>

                <div className="mt-8 space-y-3">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      TARGET_EMAIL
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-2xl border border-[#7C8CC8]/20 bg-[#11152B]/60 p-3.5 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#11152B]/90 group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-white" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-bold text-sm sm:text-base text-white group-hover:text-[#9db7ff] transition-colors truncate">
                        {TARGET_EMAIL}
                      </span>
                      <span className="block text-xs text-[#A8B1CC]">Gmail</span>
                    </div>
                  </a>

                  <a
                    href="https://www.instagram.com/webnora.info/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-2xl border border-[#7C8CC8]/20 bg-[#11152B]/60 p-3.5 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#11152B]/90 group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#1C2342] border border-[#7C8CC8]/25 flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5 text-[#60A5FA]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-bold text-sm sm:text-base text-white group-hover:text-[#9db7ff] transition-colors">
                        {t.contact.quickInstagramLabel}
                      </span>
                      <span className="block text-xs text-[#A8B1CC]">
                        {t.contact.quickInstagramSub}
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setPreferredChannelIndex(2);
                      setTimeout(() => messengerInputRef.current?.focus(), 20);
                    }}
                    className="w-full text-left flex items-center gap-3.5 rounded-2xl border border-[#7C8CC8]/20 bg-[#11152B]/60 p-3.5 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#11152B]/90 group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#1C2342] border border-[#7C8CC8]/25 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5 text-[#60A5FA]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-bold text-sm sm:text-base text-white group-hover:text-[#9db7ff] transition-colors">
                        {t.contact.quickMessengerLabel}
                      </span>
                      <span className="block text-xs text-[#A8B1CC]">
                        {t.contact.quickMessengerSub}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 flex flex-col gap-2">
                  <span className="text-xs font-bold tracking-wide text-[#A8B1CC]">
                    {t.contact.preferredChannelLabel}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 rounded-xl bg-[#11152B]/75 border border-[#7C8CC8]/20">
                    {t.contact.preferredChannelOptions.map((option, idx) => {
                      if (idx === 1) {
                        return (
                          <a
                            key={option}
                            href="https://www.instagram.com/webnora.info/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap inline-flex items-center justify-center gap-1.5 text-[#cbd3ea] hover:text-white hover:bg-white/[0.06] transition-colors"
                          >
                            <span>{option}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                          </a>
                        );
                      }

                      const active = preferredChannelIndex === idx;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setPreferredChannelIndex(idx);
                            if (idx !== 2) {
                              setErrors((prev) => ({ ...prev, messenger: undefined }));
                            }
                          }}
                          className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                            active
                              ? 'bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white'
                              : 'text-[#A8B1CC] hover:text-white'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {preferredChannelIndex === 2 && (
                  <div className="sm:col-span-2 flex flex-col gap-2">
                    <label htmlFor="messenger" className="text-xs font-bold tracking-wide text-[#A8B1CC]">
                      {t.contact.messengerLabel}
                    </label>
                    <input
                      ref={messengerInputRef}
                      id="messenger"
                      name="messenger"
                      placeholder={t.contact.messengerPlaceholder}
                      required
                      value={values.messenger}
                      onChange={(e) => handleFieldChange('messenger', e.target.value)}
                      aria-invalid={Boolean(errors.messenger)}
                      className={`min-h-[50px] rounded-xl bg-[#11152B]/75 border px-4 py-3 text-white placeholder:text-[#A8B1CC]/45 focus:outline-none focus:border-[#3B82F6] focus:ring-4 focus:ring-[#3B82F6]/20 transition-colors ${
                        errors.messenger ? 'border-red-400' : 'border-[#7C8CC8]/25'
                      }`}
                    />
                    {errors.messenger && (
                      <span className="text-xs text-red-300">{errors.messenger}</span>
                    )}
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-bold tracking-wide text-[#A8B1CC]">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    ref={nameInputRef}
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder={t.contact.namePlaceholder}
                    required
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    className={`min-h-[50px] rounded-xl bg-[#11152B]/75 border px-4 py-3 text-white placeholder:text-[#A8B1CC]/45 focus:outline-none focus:border-[#3B82F6] focus:ring-4 focus:ring-[#3B82F6]/20 transition-colors ${
                      errors.name ? 'border-red-400' : 'border-[#7C8CC8]/25'
                    }`}
                  />
                  {errors.name && (
                    <span className="text-xs text-red-300">{errors.name}</span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-bold tracking-wide text-[#A8B1CC]">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={t.contact.emailPlaceholder}
                    required
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={`min-h-[50px] rounded-xl bg-[#11152B]/75 border px-4 py-3 text-white placeholder:text-[#A8B1CC]/45 focus:outline-none focus:border-[#3B82F6] focus:ring-4 focus:ring-[#3B82F6]/20 transition-colors ${
                      errors.email ? 'border-red-400' : 'border-[#7C8CC8]/25'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-xs text-red-300">{errors.email}</span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-xs font-bold tracking-wide text-[#A8B1CC]">
                    {t.contact.companyLabel}
                  </label>
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    placeholder={t.contact.companyPlaceholder}
                    value={values.company}
                    onChange={(e) => handleFieldChange('company', e.target.value)}
                    className="min-h-[50px] rounded-xl bg-[#11152B]/75 border border-[#7C8CC8]/25 px-4 py-3 text-white placeholder:text-[#A8B1CC]/45 focus:outline-none focus:border-[#3B82F6] focus:ring-4 focus:ring-[#3B82F6]/20 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="type" className="text-xs font-bold tracking-wide text-[#A8B1CC]">
                    {t.contact.typeLabel}
                  </label>
                  <select
                    id="type"
                    name="type"
                    required
                    value={values.type}
                    onChange={(e) => handleFieldChange('type', e.target.value)}
                    aria-invalid={Boolean(errors.type)}
                    className={`min-h-[50px] rounded-xl bg-[#11152B]/75 border px-4 py-3 text-white focus:outline-none focus:border-[#3B82F6] focus:ring-4 focus:ring-[#3B82F6]/20 transition-colors ${
                      errors.type ? 'border-red-400' : 'border-[#7C8CC8]/25'
                    }`}
                  >
                    <option value="" className="bg-[#171D38]">
                      {t.contact.typePlaceholder}
                    </option>
                    {t.contact.typeOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#171D38]">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.type && (
                    <span className="text-xs text-red-300">{errors.type}</span>
                  )}
                </div>

                <div className="sm:col-span-2 flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-bold tracking-wide text-[#A8B1CC]">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    placeholder={t.contact.messagePlaceholder}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    className={`min-h-[130px] rounded-xl bg-[#11152B]/75 border px-4 py-3 text-white placeholder:text-[#A8B1CC]/45 focus:outline-none focus:border-[#3B82F6] focus:ring-4 focus:ring-[#3B82F6]/20 transition-colors resize-y ${
                      errors.message ? 'border-red-400' : 'border-[#7C8CC8]/25'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-xs text-red-300">{errors.message}</span>
                  )}
                </div>

                <div className="sm:col-span-2 flex flex-col gap-3 mt-1">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full min-h-[50px] px-7 py-3 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white text-[15px] font-bold shadow-[0_10px_30px_-10px_rgba(124,58,237,0.75)] transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-75 disabled:cursor-wait inline-flex items-center justify-center gap-2"
                  >
                    {isSending && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>{isSending ? t.contact.submitting : t.contact.submit}</span>
                  </button>

                  {statusMessage && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`text-sm px-4 py-4 rounded-xl border space-y-3 ${
                        statusMessage.type === 'ok'
                          ? 'bg-[#11152B]/80 border-[#3B82F6]/50 text-[#cfe0ff]'
                          : 'bg-red-950/40 border-red-400/50 text-red-200'
                      }`}
                    >
                      <p>{statusMessage.text}</p>
                      {(statusMessage.gmailUrl || statusMessage.mailtoUrl || statusMessage.copyText) && (
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          {statusMessage.gmailUrl && (
                            <a
                              href={statusMessage.gmailUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white text-xs font-bold shadow-md hover:-translate-y-0.5 transition-transform"
                            >
                              <span>{t.contact.openGmail}</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {statusMessage.mailtoUrl && (
                            <a
                              href={statusMessage.mailtoUrl}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/25 hover:border-white/50 text-white text-xs font-semibold transition-colors"
                            >
                              <span>{t.contact.openMailApp}</span>
                            </a>
                          )}
                          {statusMessage.copyText && (
                            <button
                              type="button"
                              onClick={() => handleCopyMessage(statusMessage.copyText!)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/25 hover:border-white/50 text-white text-xs font-semibold transition-colors"
                            >
                              {copied ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>{copied ? t.contact.copied : t.contact.copyMessage}</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <p className="text-xs text-[#A8B1CC] text-center">
                    {t.contact.hint}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#7C8CC8]/20 bg-[#0d1123]/75 pt-16 pb-8">
        <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10">
            <div>
              <a
                href="#home"
                aria-label="WEBNORA"
                className="inline-flex items-center gap-2.5 font-extrabold tracking-[0.14em] text-[17px]"
              >
                <LogoMark className="w-8 h-8" />
                <span>
                  WEB<span className="text-[#3B82F6]">NORA</span>
                </span>
              </a>
              <p className="mt-4 text-[15px] text-[#A8B1CC] max-w-xs leading-relaxed">
                {t.footer.description}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-white mb-4">
                {t.footer.navTitle}
              </h4>
              <ul className="space-y-2.5 text-[15px] text-[#A8B1CC]">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    {t.faq.kicker}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-white mb-4">
                {t.footer.servicesTitle}
              </h4>
              <ul className="space-y-2.5 text-[15px] text-[#A8B1CC]">
                {t.services.items.map((service) => (
                  <li key={service.title}>
                    <a href="#services" className="hover:text-white transition-colors">
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-white mb-4">
                {t.footer.contactTitle}
              </h4>
              <ul className="space-y-2.5 text-[15px] text-[#A8B1CC]">
                <li>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      TARGET_EMAIL
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors break-all"
                  >
                    {TARGET_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/webnora.info/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram — @webnora.info
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#7C8CC8]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#A8B1CC]">
            <span>{t.footer.copyright}</span>
            <a
              href="#home"
              aria-label={t.footer.backToTop}
              className="w-11 h-11 rounded-xl border border-[#7C8CC8]/25 flex items-center justify-center text-white transition-all duration-200 hover:bg-gradient-to-r hover:from-[#3B82F6] hover:to-[#7C3AED] hover:border-transparent hover:-translate-y-0.5"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        t={t.portfolio}
      />
    </div>
  );
}
