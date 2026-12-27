import { SITE } from '@/data/portfolio'
import { ArrowUpRightIcon, GitHubIcon } from '@/components/Icons'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

export default function Contact() {
  return (
    <section
      id='contact'
      aria-labelledby='contact-heading'
      className='relative scroll-mt-16 overflow-hidden border-t border-border bg-bg py-20 sm:py-24 lg:py-28 md:flex md:min-h-[100svh] md:flex-col md:justify-center'
    >
      <div
        aria-hidden='true'
        className='bg-editorial-grid pointer-events-none absolute inset-0'
      />
      <div className='relative z-10 mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <div className='max-w-2xl'>
          <p className='font-mono text-xs uppercase tracking-[0.12em] text-fg-muted'>
            GET IN TOUCH
          </p>

          <p className='mt-5 text-sm text-fg-muted'>
            Available for opportunities
          </p>

          <h2
            id='contact-heading'
            className='mt-5 text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-fg text-balance'
          >
            Have a project in mind?
          </h2>

          <p className='mt-3 text-[clamp(1.25rem,2.4vw,1.75rem)] font-normal leading-[1.25] tracking-[-0.02em] text-fg-muted text-balance'>
            Let&apos;s make something meaningful together.
          </p>

          <p className='mt-5 max-w-[54ch] text-base leading-[1.65] text-fg-on-secondary'>
            I&apos;m interested in developer roles, freelance opportunities, and
            interesting collaborations.
          </p>

          <div className='mt-8'>
            <a
              href={`mailto:${SITE.email}`}
              className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-opacity duration-200 hover:opacity-90 sm:w-auto ${focusRing}`}
            >
              <span>{SITE.email}</span>
              <ArrowUpRightIcon size={16} />
            </a>
          </div>

          <div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6'>
            <a
              href={SITE.github}
              target='_blank'
              rel='noopener noreferrer'
              className={`group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-fg transition-colors duration-200 hover:text-accent ${focusRing}`}
            >
              <GitHubIcon size={16} className='shrink-0' />
              <span>GitHub</span>
              <ArrowUpRightIcon
                size={15}
                className='shrink-0 text-fg-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent'
              />
            </a>

            <a
              href={SITE.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className={`group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-fg transition-colors duration-200 hover:text-accent ${focusRing}`}
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon
                size={15}
                className='shrink-0 text-fg-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent'
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
