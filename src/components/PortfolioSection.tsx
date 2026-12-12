import { useState } from 'react';
import { ArrowUpRight, Maximize2, Globe } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolio';
import { TranslationContent } from '../i18n/translations';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  t: TranslationContent['portfolio'];
}

export function PortfolioSection({ onSelectProject, t }: PortfolioSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 bg-gradient-to-b from-transparent via-[#171D38]/75 to-transparent"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#3B82F6] mb-4">
            {t.kicker}
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A8B1CC]">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PORTFOLIO_PROJECTS.map((project) => {
            const imgFailed = failedImages[project.id];
            const localized = t.projects[project.id];

            return (
              <article
                key={project.id}
                className="group relative flex flex-col rounded-[26px] bg-[#1C2342] border border-[#7C8CC8]/20 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7C5CED]/50 hover:shadow-[0_34px_70px_-30px_rgba(59,100,246,0.55)]"
              >
                {/* Live screenshot browser preview */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`${t.previewDetails}: ${project.title}`}
                  className={`relative w-full text-left pt-6 px-6 pb-0 aspect-[16/10] flex flex-col justify-end overflow-hidden bg-gradient-to-br ${project.backdropClass} cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]`}
                >
                  <div className="w-full h-full rounded-t-[14px] overflow-hidden border border-white/15 border-b-0 bg-[#0d1020] shadow-[0_-12px_40px_rgba(0,0,0,0.45)] flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
                    {/* Browser top chrome showing real live URL */}
                    <div className="h-7 px-3 flex items-center justify-between gap-3 bg-[#15192d]/95 border-b border-white/10 shrink-0">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                      </div>
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#A8B1CC] truncate">
                        <Globe className="w-3 h-3 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                        <span className="truncate">{project.domain}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#A8B1CC]/80 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        {t.expand}
                      </span>
                    </div>

                    {/* Real captured screenshot */}
                    <div className="relative flex-1 min-h-0 overflow-hidden bg-[#11152B]">
                      {!imgFailed ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div
                          className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br ${project.backdropClass}`}
                        >
                          <Globe className="w-8 h-8 text-white/60 mb-2" aria-hidden="true" />
                          <span className="text-lg font-bold text-white">{project.title}</span>
                          <span className="text-xs text-[#A8B1CC] mt-1">{project.domain}</span>
                        </div>
                      )}
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>

                {/* Card content */}
                <div className="p-7 sm:p-8 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#A8B1CC]">
                    <span className="text-[#9db7ff]">{localized.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{localized.scope}</span>
                  </div>

                  <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] text-[#A8B1CC] leading-relaxed flex-1">
                    {localized.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#7C8CC8]/15 flex flex-wrap items-center gap-3">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white text-sm font-bold whitespace-nowrap shrink-0 shadow-[0_10px_25px_-10px_rgba(124,58,237,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(59,130,246,0.75)]"
                    >
                      <span>{t.visitLive}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full border border-[#7C8CC8]/25 bg-white/[0.03] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/10"
                    >
                      <span>{t.previewDetails}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-[#A8B1CC]">
          {t.note}
        </p>
      </div>
    </section>
  );
}
