import { PROJECTS, SITE, STACK_CATEGORIES } from '@/data/portfolio'
import { ArrowUpRightIcon, GitHubIcon } from '@/components/Icons'

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

const INDEX_ROWS = [
  { label: 'Name', value: SITE.name },
  { label: 'Location', value: SITE.location },
  { label: 'Focus', value: 'Full-Stack & AI' },
  { label: 'Availability', value: SITE.availability },
] as const

const PROJECT_COUNT = String(PROJECTS.length).padStart(2, '0')
const TECH_COUNT = String(
  STACK_CATEGORIES.reduce((total, category) => total + category.items.length, 0),
).padStart(2, '0')

function renderWordmark() {
  if (SITE.wordmark.endsWith('.')) {
    return (
      <>
        {SITE.wordmark.slice(0, -1)}
        <span className='text-accent'>.</span>
      </>
    )
  }

  return SITE.wordmark
}

export default function Hero() {
  return (
    <section
      id='top'
      aria-labelledby='hero-heading'
      className='relative overflow-hidden scroll-mt-[65px] bg-bg py-14 sm:py-16 md:flex md:min-h-[calc(100svh-65px)] md:flex-col md:justify-center md:py-16 lg:py-20'
    >
      <div
        aria-hidden='true'
        className='bg-editorial-grid pointer-events-none absolute inset-0'
      />

      <div className='relative z-10 mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <div className='grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14'>
          <div className='flex flex-col items-start lg:col-span-7'>
            <p className='font-mono text-[11px] tracking-[0.14em] uppercase text-fg-muted sm:text-xs'>
              {SITE.eyebrow}
            </p>

            <h1
              id='hero-heading'
              className='mt-5 max-w-[16ch] text-[clamp(2.65rem,5.6vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.04em] text-balance text-fg sm:mt-6'
            >
              Building thoughtful digital experiences.
            </h1>

            <p className='mt-6 max-w-[54ch] text-base leading-[1.65] text-fg-muted sm:mt-7 sm:text-lg'>
              I&apos;m {SITE.shortName}, a full-stack developer focused on
              building modern web applications, scalable backend systems, and
              AI-powered products.
            </p>

            <div className='mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9'>
              <a
                href='#work'
                className={`inline-flex min-h-[44px] items-center justify-center rounded-md bg-fg px-5 text-sm font-medium text-bg transition-opacity duration-200 hover:opacity-90 ${FOCUS_RING}`}
              >
                Explore My Work
              </a>

              <a
                href={SITE.github}
                target='_blank'
                rel='noopener noreferrer'
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-border bg-bg px-4 text-sm font-medium text-fg transition-[background-color,border-color,color] duration-200 hover:border-fg/30 hover:bg-bg-secondary ${FOCUS_RING}`}
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
                <ArrowUpRightIcon size={14} className='text-fg-muted' />
              </a>
            </div>
          </div>

          <aside
            aria-label='Profile index'
            className='rounded-2xl border border-border bg-bg p-6 sm:p-7 lg:col-span-5'
          >
            <div className='flex items-baseline justify-between gap-4'>
              <p className='font-sans text-xl font-semibold tracking-[0.06em] uppercase text-fg'>
                {renderWordmark()}
              </p>
              <span className='font-mono text-[11px] tracking-[0.12em] uppercase tabular-nums text-fg-muted'>
                00 / INDEX
              </span>
            </div>

            <dl className='mt-5 divide-y divide-border border-y border-border'>
              {INDEX_ROWS.map((row) => (
                <div
                  key={row.label}
                  className='flex items-baseline justify-between gap-4 py-3.5'
                >
                  <dt className='shrink-0 font-mono text-[11px] tracking-[0.1em] uppercase text-fg-muted'>
                    {row.label}
                  </dt>
                  <dd className='text-right text-sm text-fg'>{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className='mt-5 grid grid-cols-2 gap-4 pt-1'>
              <div>
                <p className='font-sans text-2xl font-medium tracking-[-0.03em] tabular-nums text-fg sm:text-[1.75rem]'>
                  {PROJECT_COUNT}
                </p>
                <p className='mt-0.5 font-mono text-[11px] tracking-[0.1em] uppercase text-fg-muted'>
                  Projects
                </p>
              </div>
              <div className='border-l border-border pl-4'>
                <p className='font-sans text-2xl font-medium tracking-[-0.03em] tabular-nums text-fg sm:text-[1.75rem]'>
                  {TECH_COUNT}
                </p>
                <p className='mt-0.5 font-mono text-[11px] tracking-[0.1em] uppercase text-fg-muted'>
                  Technologies
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
