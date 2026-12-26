import { useState } from 'react';
import { ArrowRight, ExternalLink, Film, Play } from 'lucide-react';
import { INTEGRATED_GUARANTEE_REGISTER } from '../data/aicPageData';
import { resolvePrimaryInstitutionLogo } from '../data/bookCovers';
import { InstitutionLogoBadge } from './InstitutionLogo';
import {
  FILMOGRAFIA_INTRO_LINKS,
  FILMOGRAFIA_INTRO_TEXT,
  FILMOGRAFIA_VIDEOS,
  VIMEO_ARCHIVE_VIDEOS,
  type FilmografiaVideoItem,
} from '../data/filmografiaData';
import {
  DOCUMENTARY_EPISODES,
  PAOLO_WORKS_CATALOG,
  VIDEO_CINETECA,
} from '../data/portalCatalogs';
import type { SectionId } from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';

interface FilmografiaPageProps {
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onNavigate: (section: SectionId) => void;
}

function VideoThumb({ video }: { video: FilmografiaVideoItem }) {
  const [failed, setFailed] = useState(false);

  const thumbSrc = video.coverImage
    ? video.coverImage
    : video.youtubeId
    ? `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
    : null;

  if (thumbSrc && !failed) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded border border-aic-line bg-aic-surface">
        <img
          src={thumbSrc}
          alt={video.mediaCaption}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
        <div
          className="absolute inset-0 flex items-center justify-center bg-[#001744]/20"
          aria-hidden="true"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-aic-blue shadow">
            <Play className="h-5 w-5 fill-current ml-0.5" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-video w-full flex-col justify-between rounded border border-aic-line bg-[#f3f6fb] p-4">
      <div className="flex items-center justify-between gap-2 text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-blue tabular-nums">
        <span className="inline-flex items-center gap-1.5">
          <Film className="h-3.5 w-3.5" />
          Video {video.num} di {FILMOGRAFIA_VIDEOS.length}
        </span>
      </div>
      <p className="text-[13px] font-semibold leading-snug text-aic-ink line-clamp-3">
        {video.mediaCaption}
      </p>
      <div className="text-[11.5px] text-aic-muted">
        {video.subtitle ?? 'Archivio audiovisivo ufficiale'}
      </div>
    </div>
  );
}

export function FilmografiaPage({ onSelectPeriod, onNavigate }: FilmografiaPageProps) {
  const [archiveTab, setArchiveTab] = useState<'none' | 'documentario' | 'cineteca' | 'vimeo' | 'paolo'>(
    'none'
  );

  const jumpToVideo = (num: number) => {
    const el = document.getElementById(`filmografia-video-${num}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mt-8 space-y-12">
      {/* Introduzione e collegamenti rapidi */}
      <section aria-label="Introduzione alla Filmografia" className="max-w-[920px] space-y-6">
        <p className="text-[16.5px] leading-[1.68] text-aic-body">
          {FILMOGRAFIA_INTRO_TEXT}
        </p>

        <ul
          role="list"
          className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden"
        >
          {FILMOGRAFIA_INTRO_LINKS.map((item) => (
            <li key={item.label}>
              {item.internalSection ? (
                <button
                  type="button"
                  onClick={() => onNavigate(item.internalSection!)}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  <span className="text-[15px] font-semibold text-aic-blue">
                    {item.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-aic-blue shrink-0" />
                </button>
              ) : (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors"
                >
                  <span className="text-[15px] font-semibold text-aic-blue">
                    {item.label}
                  </span>
                  <ExternalLink className="w-4 h-4 text-aic-blue shrink-0" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Indice dei video (1-16) */}
      <section aria-labelledby="indice-video-title">
        <h2
          id="indice-video-title"
          className="font-sans font-bold text-[22px] text-aic-blue border-b border-aic-line pb-2.5"
        >
          Indice dei video
        </h2>
        <ol className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y divide-aic-line md:divide-y-0">
          {FILMOGRAFIA_VIDEOS.map((video) => (
            <li
              key={video.num}
              className="py-3 md:border-b md:border-aic-line"
            >
              <button
                type="button"
                onClick={() => jumpToVideo(video.num)}
                className="w-full text-left flex items-baseline gap-3 group cursor-pointer"
              >
                <span className="font-sans font-bold text-[14px] text-aic-blue tabular-nums shrink-0 w-7">
                  {video.num}.
                </span>
                <span className="min-w-0">
                  <span className="block text-[14.5px] font-semibold text-aic-ink group-hover:text-aic-blue group-hover:underline leading-snug">
                    {video.title}
                  </span>
                  <span className="block mt-0.5 text-[12.5px] text-aic-muted leading-snug">
                    {video.mediaCaption}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* Schede complete Video 1–16 */}
      <section aria-label="Documentazione video completa" className="space-y-8">
        {FILMOGRAFIA_VIDEOS.map((video) => (
          <article
            key={video.num}
            id={`filmografia-video-${video.num}`}
            className="scroll-mt-28 border border-aic-line rounded-lg bg-white p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start">
              <div className="md:col-span-4 space-y-2">
                {video.primaryVideoUrl ? (
                  <a
                    href={video.primaryVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <VideoThumb video={video} />
                  </a>
                ) : (
                  <VideoThumb video={video} />
                )}
                <p className="text-[12.5px] leading-snug text-aic-muted">
                  {video.mediaCaption}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-aic-blue tabular-nums">
                  Video {video.num} di {FILMOGRAFIA_VIDEOS.length}
                </p>
                <h3 className="mt-1 font-sans font-bold text-[20px] sm:text-[22px] leading-[1.25] text-aic-ink">
                  {video.title}
                </h3>
                {video.subtitle && (
                  <p className="mt-1.5 text-[13.5px] font-semibold text-aic-blue">
                    {video.subtitle}
                  </p>
                )}
                {video.description && (
                  <p className="mt-2.5 text-[15.5px] leading-[1.65] text-aic-body">
                    {video.description}
                  </p>
                )}

                {video.relatedLinks.length > 0 && (
                  <ul
                    role="list"
                    className="mt-4 divide-y divide-aic-line border-t border-aic-line"
                  >
                    {video.relatedLinks.map((link, idx) => (
                      <li key={`${video.num}-link-${idx}`} className="py-2.5">
                        {link.caption && (
                          <p className="text-[12.5px] text-aic-muted leading-snug">
                            {link.caption}
                          </p>
                        )}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-start gap-1.5 text-[14.5px] font-semibold text-aic-blue hover:underline leading-snug"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 mt-1 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {video.primaryVideoUrl && (
                  <div className="mt-4 pt-3 border-t border-aic-line">
                    <a
                      href={video.primaryVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
                    >
                      {video.primaryVideoLabel ?? 'Apri il video'}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Cataloghi audiovisivi supplementari dell'archivio */}
      <section aria-labelledby="archivi-filmografia-title" className="pt-4 max-w-[960px]">
        <h2
          id="archivi-filmografia-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Altri cataloghi audiovisivi in archivio
        </h2>
        <div
          className="mt-4 flex flex-wrap items-center gap-1.5 pb-4 border-b border-aic-line"
          role="tablist"
          aria-label="Cataloghi audiovisivi supplementari"
        >
          {(
            [
              {
                id: 'documentario',
                label: `Serie Scientifica (${DOCUMENTARY_EPISODES.length})`,
              },
              { id: 'cineteca', label: `Cineteca Dailymotion (${VIDEO_CINETECA.length})` },
              { id: 'vimeo', label: `Archivio Vimeo (${VIMEO_ARCHIVE_VIDEOS.length})` },
              {
                id: 'paolo',
                label: `Paolo Falace 1963–1994 (${PAOLO_WORKS_CATALOG.length})`,
              },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={archiveTab === t.id}
              onClick={() => setArchiveTab(archiveTab === t.id ? 'none' : t.id)}
              className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                archiveTab === t.id
                  ? 'bg-aic-blue text-white border-aic-blue'
                  : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {archiveTab === 'documentario' && (
          <ol className="divide-y divide-aic-line">
            {DOCUMENTARY_EPISODES.map((ep) => (
              <li
                key={ep.num}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-2 text-[13px] font-bold uppercase tracking-[0.04em] text-aic-blue tabular-nums">
                  Ep. {ep.num}
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-sans font-bold text-[17.5px] text-aic-ink">
                    {ep.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.6] text-aic-body">
                    {ep.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}

        {archiveTab === 'cineteca' && (
          <ul role="list" className="divide-y divide-aic-line">
            {VIDEO_CINETECA.map((vid) => (
              <li
                key={vid.num}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-2 text-[13.5px] text-aic-muted tabular-nums">
                  <span className="font-bold text-aic-blue">N° {vid.num}</span>
                  {vid.dur ? ` · ${vid.dur}` : ''}
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-sans font-bold text-[17px] text-aic-ink">
                    {vid.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-aic-muted">{vid.type}</p>
                  <p className="mt-1 text-[15px] leading-[1.6] text-aic-body">
                    {vid.desc}
                  </p>
                  {vid.url && (
                    <a
                      href={vid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-[14px] font-semibold text-aic-blue hover:underline"
                    >
                      Guarda il video
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {archiveTab === 'vimeo' && (
          <ul role="list" className="divide-y divide-aic-line">
            {VIMEO_ARCHIVE_VIDEOS.map((vid, idx) => (
              <li
                key={vid.id}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-2 text-[13.5px] font-bold text-aic-blue tabular-nums">
                  Vimeo {idx + 1}
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-sans font-bold text-[17px] text-aic-ink">
                    {vid.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-aic-muted">{vid.context}</p>
                  <a
                    href={vid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-[14px] font-semibold text-aic-blue hover:underline"
                  >
                    Apri su Vimeo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}

        {archiveTab === 'paolo' && (
          <ul role="list" className="divide-y divide-aic-line">
            {PAOLO_WORKS_CATALOG.map((w, idx) => (
              <li
                key={`${w.title}-${idx}`}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-2 text-[14px] font-bold text-aic-blue tabular-nums">
                  {w.year ?? '—'}
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-sans font-bold text-[16.5px] text-aic-ink">
                    {w.title}
                  </h3>
                  <p className="mt-0.5 text-[12.5px] text-aic-muted capitalize">
                    {w.type}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.55] text-aic-body">
                    {w.details}
                  </p>
                  {w.link && (
                    <a
                      href={w.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-[13.5px] font-semibold text-aic-blue hover:underline"
                    >
                      Scheda esterna
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Registro Integrato Garanzie */}
      <section aria-labelledby="film-garanzie-title" className="pt-4 max-w-[820px]">
        <h2
          id="film-garanzie-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Registro Integrato Garanzie
        </h2>
        <ul
          role="list"
          className="mt-4 divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden"
        >
          {INTEGRATED_GUARANTEE_REGISTER.map((row) => {
            const logo = resolvePrimaryInstitutionLogo(row.entity);
            return (
              <li
                key={row.num}
                className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <span className="inline-flex items-center gap-3 text-[15.5px] text-aic-ink font-medium min-w-0">
                  {logo && <InstitutionLogoBadge logo={logo} size="sm" />}
                  <span>
                    <strong className="font-bold text-aic-blue tabular-nums mr-1.5">
                      {row.num}.
                    </strong>
                    {row.entity}
                  </span>
                </span>
                <span className="text-[14.5px] font-bold text-aic-muted tabular-nums">
                  {row.value}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Indice cronologico */}
      <section aria-labelledby="film-indice-title" className="max-w-[760px]">
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="film-indice-title"
              className="font-sans font-bold text-[19px] sm:text-[21px] text-aic-blue leading-tight"
            >
              Indice cronologico
            </h2>
          </div>
          <ul role="list" className="divide-y divide-aic-line">
            {CHRONO_ERA_BUCKETS.map((period) => (
              <li key={period.id}>
                <button
                  type="button"
                  onClick={() => onSelectPeriod(period.id, 'all')}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left bg-white hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  <span
                    className={`text-[15.5px] sm:text-[16px] leading-snug ${
                      period.id === 'all'
                        ? 'font-bold text-aic-ink'
                        : 'font-normal text-aic-body'
                    }`}
                  >
                    {period.label}
                  </span>
                  <span className="text-[14.5px] sm:text-[15px] text-aic-muted tabular-nums whitespace-nowrap shrink-0">
                    {period.countLabel}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
