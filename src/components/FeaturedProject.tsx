'use client';

import React, { useState } from 'react';
import { linkifyServices } from '@/utils/serviceLinks';

export interface FeaturedProjectPhoto {
  /** Path under /public, e.g. /images/projects/leuthauser-speculator/exterior-after.jpg */
  src: string;
  alt: string;
  /** Badge shown over the photo. Omit for photos that are not part of a pair. */
  stage?: 'Before' | 'After';
  caption?: string;
}

/** A before/after pair shown side by side, e.g. the same window inside and out. */
export interface FeaturedProjectComparison {
  /** Label for the pair, e.g. "From the Lake Side" or "The Dining Room View". */
  label: string;
  before: FeaturedProjectPhoto;
  after: FeaturedProjectPhoto;
}

export interface FeaturedProjectData {
  /** Small label above the headline. Defaults to "Featured Project". */
  eyebrow?: string;
  /** Headline for the project, e.g. "A Camp on Piseco Lake". */
  title: string;
  /** Where the work happened, e.g. "Speculator, NY". */
  location: string;
  /** How the homeowners are credited. First names only — never a street address. */
  homeowner?: string;
  /** Where the homeowners call home, e.g. "Clinton, NY". */
  homeownerFrom?: string;
  /** Services delivered, e.g. ["Replacement Windows", "Picture Window"]. */
  scope?: string[];
  /** How long the install took, e.g. "3 days". */
  timeframe?: string;
  /** Short introduction. One or two paragraphs reads best. */
  intro: string[];
  /** Before/after pairs. Rendered above `photos`. */
  comparisons?: FeaturedProjectComparison[];
  /** Standalone photos for projects without a matching before shot. */
  photos?: FeaturedProjectPhoto[];
  quote?: {
    text: string;
    attribution?: string;
  };
}

interface FeaturedProjectProps {
  project: FeaturedProjectData;
  townName: string;
}

/**
 * Renders a project photo, falling back to a warm gradient tile when the file
 * is missing so the layout never shows a broken-image icon.
 */
function ProjectPhoto({
  photo,
  sizes,
  priority = false
}: {
  photo: FeaturedProjectPhoto;
  sizes: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="featured-photo group relative aspect-3/4 overflow-hidden rounded-lg bg-linear-to-br from-warm-tan via-accent-gold to-oatmeal shadow-xl">
      {!failed && (
        <img
          src={photo.src}
          alt={photo.alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      {failed && (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <span className="body-sans text-center text-xs uppercase tracking-widest text-charcoal/60">
            Photo coming soon
          </span>
        </div>
      )}

      {photo.stage && (
        <span
          className={`body-sans absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest shadow-lg ${
            photo.stage === 'After'
              ? 'bg-accent-gold text-charcoal'
              : 'bg-charcoal/80 text-creamy-white backdrop-blur-sm'
          }`}
        >
          {photo.stage}
        </span>
      )}

      {photo.caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal/90 via-charcoal/50 to-transparent px-4 pb-4 pt-12">
          <span className="body-sans text-xs font-medium leading-snug tracking-wide text-creamy-white">
            {photo.caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

export default function FeaturedProject({ project, townName }: FeaturedProjectProps) {
  const linkLocation = `${townName.toLowerCase()}-featured-project`;
  const comparisons = project.comparisons ?? [];
  const photos = project.photos ?? [];
  const hasFacts = Boolean(project.scope?.length) || Boolean(project.timeframe);

  return (
    <section className="featured-project relative overflow-hidden bg-charcoal px-6 py-24 text-creamy-white">
      {/* Warm ambient wash so the dark band still reads as part of the palette */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-warm-tan/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-accent-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="featured-reveal mb-14 text-center">
          <p className="body-sans mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent-gold">
            {project.eyebrow ?? 'Featured Project'}
          </p>
          <h2 className="heading-primary text-4xl text-creamy-white md:text-5xl">
            {project.title}
            <span className="featured-underline mx-auto mt-5 block h-1 w-28 rounded-full bg-linear-to-r from-warm-tan to-accent-gold" />
          </h2>
          <p className="body-serif mt-5 text-xl text-warm-tan">{project.location}</p>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Photography */}
          <div className="space-y-10 lg:col-span-7">
            {comparisons.map((comparison, index) => (
              <div key={comparison.label}>
                <p className="body-sans mb-4 text-xs uppercase tracking-[0.25em] text-creamy-white/50">
                  {comparison.label}
                </p>
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  <ProjectPhoto
                    photo={{ ...comparison.before, stage: 'Before' }}
                    sizes="(min-width: 1024px) 29vw, 50vw"
                    priority={index === 0}
                  />
                  <ProjectPhoto
                    photo={{ ...comparison.after, stage: 'After' }}
                    sizes="(min-width: 1024px) 29vw, 50vw"
                    priority={index === 0}
                  />
                </div>
              </div>
            ))}

            {photos.length > 0 && (
              <div
                className={`grid gap-4 sm:gap-5 ${
                  photos.length === 1
                    ? 'mx-auto max-w-sm grid-cols-1 sm:max-w-md'
                    : 'grid-cols-2'
                }`}
              >
                {photos.map((photo, index) => (
                  <ProjectPhoto
                    key={`${photo.src}-${index}`}
                    photo={photo}
                    sizes={
                      photos.length === 1
                        ? '(min-width: 1024px) 58vw, 100vw'
                        : '(min-width: 1024px) 29vw, 50vw'
                    }
                    priority={comparisons.length === 0 && index === 0}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Introduction and project facts */}
          <div className="featured-reveal lg:col-span-5 lg:sticky lg:top-8">
            {project.homeowner && (
              <p className="body-sans mb-6 text-sm font-medium uppercase tracking-widest text-accent-gold">
                {project.homeowner}
                {project.homeownerFrom && (
                  <span className="text-creamy-white/60"> · {project.homeownerFrom}</span>
                )}
              </p>
            )}

            {project.intro.map((paragraph, index) => (
              <p key={index} className="body-serif mb-5 text-lg leading-relaxed text-creamy-white/85">
                {linkifyServices(
                  paragraph,
                  linkLocation,
                  'text-accent-gold underline decoration-accent-gold/40 hover:text-warm-tan transition-colors duration-300'
                )}
              </p>
            ))}

            {hasFacts && (
              <dl className="mt-8 space-y-5 border-t border-creamy-white/15 pt-8">
                {project.scope && project.scope.length > 0 && (
                  <div>
                    <dt className="body-sans mb-3 text-xs uppercase tracking-widest text-creamy-white/50">
                      Project Scope
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                      {project.scope.map((item) => (
                        <span
                          key={item}
                          className="body-sans rounded-full border border-warm-tan/40 bg-warm-tan/10 px-4 py-1.5 text-sm text-warm-tan"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}

                {project.timeframe && (
                  <div>
                    <dt className="body-sans mb-2 text-xs uppercase tracking-widest text-creamy-white/50">
                      Completed In
                    </dt>
                    <dd className="body-serif text-lg text-creamy-white">{project.timeframe}</dd>
                  </div>
                )}
              </dl>
            )}

            {project.quote && (
              <blockquote className="mt-8 border-l-2 border-warm-tan pl-6">
                <p className="body-serif text-lg italic leading-relaxed text-creamy-white">
                  &ldquo;{project.quote.text}&rdquo;
                </p>
                {project.quote.attribution && (
                  <footer className="body-sans mt-3 text-sm text-warm-tan">
                    — {project.quote.attribution}
                  </footer>
                )}
              </blockquote>
            )}

            <a
              href="https://www.newyorksash.com/quote"
              target="_blank"
              rel="noopener noreferrer"
              className="body-sans mt-10 inline-flex items-center rounded-lg bg-warm-tan px-8 py-4 font-medium tracking-wide text-charcoal transition-all duration-300 hover:scale-105 hover:bg-accent-gold"
            >
              Start Your {townName} Project →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
