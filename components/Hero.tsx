import { HERO_META, SITE } from '@/data/portfolio'
import { ArrowUpRightIcon, GitHubIcon } from '@/components/Icons'

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

export default function Hero() {
  return (
    <section
      id='top'
      aria-labelledby='hero-heading'
      className='scroll-mt-[65px] pt-14 pb-16 md:flex md:min-h-[calc(100svh-65px)] md:flex-col md:justify-center md:py-16 lg:py-20'
    >
      <div className='mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <div className='flex flex-col items-start'>
          <p className='font-mono text-[11px] tracking-[0.14em] uppercase text-fg-muted sm:text-xs'>
            {SITE.eyebrow}
          </p>

          <h1
            id='hero-heading'
            className='mt-5 max-w-[17ch] text-[clamp(2.6rem,6.4vw,5.25rem)] font-medium leading-[1.03] tracking-[-0.04em] text-balance text-fg sm:mt-6'
          >
            Building thoughtful digital experiences.
          </h1>

          <p className='mt-6 max-w-[58ch] text-base leading-[1.65] text-fg-muted sm:mt-7 sm:text-lg'>
            I&apos;m {SITE.shortName}, a full-stack developer focused on
            building modern web applications, scalable backend systems, and
            AI-powered products.
          </p>

          <div className='mt-9 flex flex-wrap items-center gap-3.5 sm:mt-10'>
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
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-border px-4 text-sm font-medium text-fg transition-[background-color,border-color,color] duration-200 hover:border-fg/30 hover:bg-bg-secondary ${FOCUS_RING}`}
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
              <ArrowUpRightIcon size={14} className='text-fg-muted' />
            </a>
          </div>
        </div>

        <dl className='mt-16 grid grid-cols-1 gap-6 border-t border-border pt-7 sm:mt-20 sm:grid-cols-3 sm:gap-8 sm:pt-8 lg:mt-24'>
          {HERO_META.map((item) => (
            <div key={item.label} className='flex flex-col gap-1.5'>
              <dt className='font-mono text-[11px] tracking-[0.12em] uppercase text-fg-muted'>
                {item.label}
              </dt>
              <dd className='text-sm text-fg'>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
