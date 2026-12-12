import { useEffect } from 'react';
import { ArrowUpRight, Check, Globe, X } from 'lucide-react';
import { PortfolioProject } from '../data/portfolio';
import { TranslationContent } from '../i18n/translations';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  t: TranslationContent['portfolio'];
}

export function ProjectModal({ project, onClose, t }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const localized = t.projects[project.id];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#060814]/85 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#171D38] border border-[#7C8CC8]/25 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modalClose}
          className="absolute top-4 right-4 z-20 w-11 h-11 rounded-xl bg-[#11152B]/90 border border-[#7C8CC8]/30 text-white flex items-center justify-center transition-colors hover:bg-gradient-to-r hover:from-[#3B82F6] hover:to-[#7C3AED] hover:border-transparent"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Full-width browser preview */}
        <div className={`pt-7 px-5 sm:px-8 pb-0 bg-gradient-to-br ${project.backdropClass}`}>
          <div className="rounded-t-2xl overflow-hidden border border-white/15 border-b-0 bg-[#0d1020] shadow-2xl">
            <div className="h-8 px-4 flex items-center justify-between bg-[#15192d] border-b border-white/10">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-[#A8B1CC] hover:text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                <span>{project.domain}</span>
              </a>
              <div className="w-8" aria-hidden="true" />
            </div>

            <div className="aspect-[16/10] w-full bg-[#11152B]">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Details footer */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#A8B1CC]">
            <span className="text-[#9db7ff]">{localized.category}</span>
            <span aria-hidden="true">·</span>
            <span>{localized.scope}</span>
            <span aria-hidden="true">·</span>
            <span>{t.modalConceptTag}</span>
          </div>

          <h3 id="project-modal-title" className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
            {project.title}
          </h3>

          <p className="mt-3 text-base text-[#A8B1CC] leading-relaxed">
            {localized.details}
          </p>

          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {localized.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl bg-[#11152B]/70 border border-[#7C8CC8]/15 px-3.5 py-3 text-sm text-[#cbd3ea]"
              >
                <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 pt-5 border-t border-[#7C8CC8]/15 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#A8B1CC]">
              {t.modalHostedAt}{' '}
              <strong className="text-white font-semibold">{project.domain}</strong>
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 py-2 rounded-full border border-[#7C8CC8]/25 text-sm font-semibold text-[#A8B1CC] hover:text-white hover:border-[#7C8CC8]/50 transition-colors"
              >
                {t.modalClose}
              </button>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white text-sm font-bold whitespace-nowrap shrink-0 shadow-[0_10px_28px_-10px_rgba(124,58,237,0.75)] hover:-translate-y-0.5 transition-transform"
              >
                <span>{t.modalOpenLive}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
