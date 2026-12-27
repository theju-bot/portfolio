import Image from 'next/image'
import { PROJECTS, type Project } from '@/data/portfolio'
import { ArrowUpRightIcon, GitHubIcon } from './Icons'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

function BrowserBar({ url, label }: { url?: string; label?: string }) {
  return (
    <div className='flex h-[32px] items-center justify-between gap-4 border-b border-border bg-bg-secondary px-3.5'>
      <span className='truncate font-mono text-[11px] tracking-[0.02em] text-fg-on-secondary'>
        {url ?? ''}
      </span>
      {label && (
        <span className='shrink-0 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-on-secondary'>
          {label}
        </span>
      )}
    </div>
  )
}

function FeaturedProject({ project }: { project: Project }) {
  const previewHref = project.demoUrl ?? project.repoUrl
  const surfaceClass =
    project.imageSurface === 'light' ? 'bg-white' : 'bg-[#111111]'

  const previewFrame = (
    <div className='rounded-2xl border border-border bg-bg-secondary p-2.5 transition-colors duration-200 hover:border-fg/20 sm:p-3.5'>
      <div className='overflow-hidden rounded-xl border border-border bg-bg'>
        <BrowserBar url={project.displayUrl} label='Featured Case' />
        <div
          className={`relative aspect-[16/9.2] w-full overflow-hidden ${surfaceClass}`}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            loading='lazy'
            sizes='(max-width: 1120px) 100vw, 1020px'
            className='object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]'
          />
        </div>
      </div>
    </div>
  )

  return (
    <article className='mt-12 sm:mt-14'>
      {previewHref ? (
        <a
          href={previewHref}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={
            project.demoUrl
              ? `Open ${project.title} live demo`
              : `Open ${project.title} source code`
          }
          className={`group block rounded-2xl ${focusRing}`}
        >
          {previewFrame}
        </a>
      ) : (
        <div className='group'>{previewFrame}</div>
      )}

      <div className='mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12'>
        <div className='flex flex-col lg:col-span-6'>
          <p className='font-mono text-[11px] uppercase tracking-[0.14em] text-accent tabular-nums'>
            Featured Project
          </p>
          <h3 className='mt-2.5 text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-fg sm:text-[2rem]'>
            {project.title}
          </h3>
          <p className='mt-1.5 text-sm font-medium text-fg-muted'>
            {project.subtitle}
          </p>
          <p className='mt-4 max-w-[56ch] text-[15px] leading-[1.65] text-fg-muted'>
            {project.description}
          </p>

          <div className='mt-6 flex flex-wrap items-center gap-3'>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target='_blank'
                rel='noopener noreferrer'
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity duration-200 ease-out hover:opacity-85 ${focusRing}`}
              >
                <span>Live Demo</span>
                <ArrowUpRightIcon size={15} />
              </a>
            )}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target='_blank'
                rel='noopener noreferrer'
                className={`link-underline inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-1 text-sm font-medium text-fg-muted hover:text-fg ${focusRing}`}
              >
                <GitHubIcon size={15} />
                <span>Source Code</span>
              </a>
            ) : (
              <span className='inline-flex min-h-[40px] items-center rounded-md border border-border bg-bg-secondary px-3.5 font-mono text-xs text-fg-on-secondary'>
                Source private
              </span>
            )}
          </div>
        </div>

        <div className='flex flex-col justify-between gap-6 lg:col-span-6'>
          <ul className='divide-y divide-border border-y border-border'>
            {project.highlights.map((highlight, index) => (
              <li
                key={highlight}
                className='flex items-start gap-3.5 py-3.5 text-sm leading-[1.6] text-fg'
              >
                <span
                  aria-hidden='true'
                  className='shrink-0 pt-0.5 font-mono text-xs text-fg-muted tabular-nums'
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <ul
            aria-label={`${project.title} technologies`}
            className='flex flex-wrap gap-2'
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className='rounded-md border border-border bg-bg-secondary px-2.5 py-1 font-mono text-[11.5px] text-fg-on-secondary'
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const previewHref = project.demoUrl ?? project.repoUrl
  const isContain = project.imageFit === 'contain'
  const surfaceClass =
    project.imageSurface === 'light' ? 'bg-white' : 'bg-[#111111]'

  const previewFrame = (
    <div className='overflow-hidden rounded-xl border border-border bg-bg'>
      <BrowserBar url={project.displayUrl} />
      {isContain ? (
        <div
          className={`aspect-[16/10] w-full overflow-hidden p-3 sm:p-4 ${surfaceClass}`}
        >
          <div className='relative h-full w-full'>
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              loading='lazy'
              sizes='(max-width: 768px) 100vw, 500px'
              className='object-contain object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]'
            />
          </div>
        </div>
      ) : (
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden ${surfaceClass}`}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            loading='lazy'
            sizes='(max-width: 768px) 100vw, 500px'
            className='object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]'
          />
        </div>
      )}
    </div>
  )

  return (
    <article className='flex h-full flex-col rounded-2xl border border-border bg-bg p-2.5 transition-colors duration-200 hover:border-fg/20 sm:p-3'>
      {previewHref ? (
        <a
          href={previewHref}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={
            project.demoUrl
              ? `Open ${project.title} live demo`
              : `Open ${project.title} source code`
          }
          className={`group block rounded-xl ${focusRing}`}
        >
          {previewFrame}
        </a>
      ) : (
        <div className='group'>{previewFrame}</div>
      )}

      <div className='flex flex-1 flex-col px-3.5 pt-5 pb-3.5 sm:px-4 sm:pt-6 sm:pb-4'>
        <h3 className='text-xl font-medium leading-[1.2] tracking-[-0.02em] text-fg'>
          {project.title}
        </h3>
        <p className='mt-1 text-sm text-fg-muted'>{project.subtitle}</p>
        <p className='mt-3.5 text-[14.5px] leading-[1.6] text-fg-muted'>
          {project.description}
        </p>

        <ul className='mt-5 space-y-2 border-t border-border pt-4 text-[13.5px] leading-[1.55] text-fg-muted'>
          {project.highlights.map((highlight) => (
            <li key={highlight} className='flex items-start gap-2.5'>
              <span
                aria-hidden='true'
                className='mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-fg-muted/60'
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <ul
          aria-label={`${project.title} technologies`}
          className='mt-5 flex flex-wrap gap-1.5'
        >
          {project.stack.map((tech) => (
            <li
              key={tech}
              className='rounded-md border border-border bg-bg-secondary px-2 py-1 font-mono text-[11px] text-fg-on-secondary'
            >
              {tech}
            </li>
          ))}
        </ul>

        {(project.demoUrl || project.repoUrl) && (
          <div className='mt-auto pt-6'>
            <div className='flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4'>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`link-underline inline-flex min-h-[36px] items-center gap-1.5 rounded-sm text-sm font-medium text-fg ${focusRing}`}
                >
                  <span>Live Demo</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`link-underline inline-flex min-h-[36px] items-center gap-1.5 rounded-sm text-sm font-medium text-fg-muted hover:text-fg ${focusRing}`}
                >
                  <GitHubIcon size={15} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const featured = PROJECTS.filter((project) => project.featured)
  const secondary = PROJECTS.filter((project) => !project.featured)
  const projectCount = String(PROJECTS.length).padStart(2, '0')

  return (
    <section
      id='work'
      aria-labelledby='work-heading'
      className='scroll-mt-16 border-t border-border bg-bg py-20 sm:py-24 md:flex md:min-h-[100svh] md:flex-col md:justify-center lg:py-28'
    >
      <div className='mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <header className='flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between'>
          <div>
            <p className='font-mono text-xs uppercase tracking-[0.14em] text-fg-muted tabular-nums'>
              02 / Selected Work
            </p>
            <h2
              id='work-heading'
              className='mt-3 text-[clamp(2rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-fg text-balance'
            >
              Projects built to ship.
            </h2>
          </div>

          <div className='flex flex-col gap-2.5 lg:items-end lg:text-right'>
            <p className='max-w-[44ch] text-[15px] leading-[1.65] text-fg-muted'>
              Full-stack platforms, collaborative tools, and focused engineering
              builds across frontend interfaces, APIs, and data pipelines.
            </p>
            <p className='font-mono text-xs uppercase tracking-[0.12em] text-fg-muted tabular-nums'>
              {projectCount} Projects
            </p>
          </div>
        </header>

        {featured.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}

        {secondary.length > 0 && (
          <div className='mt-14 grid grid-cols-1 gap-6 border-t border-border pt-14 md:grid-cols-2 lg:mt-16 lg:gap-8 lg:pt-16'>
            {secondary.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
