import { SITE } from '@/data/portfolio'
import { ArrowUpIcon } from '@/components/Icons'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

export default function Footer() {
  const year = new Date().getFullYear()
  const wordmarkBase = SITE.wordmark.replace(/\.$/, '')

  return (
    <footer className='border-t border-border'>
      <div className='mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10'>
        <div className='flex flex-wrap items-center gap-x-4 gap-y-1'>
          <span className='text-sm font-semibold tracking-[-0.02em] text-fg'>
            {wordmarkBase}
            <span className='text-accent'>.</span>
          </span>
          <p className='font-mono text-xs text-fg-muted tabular-nums'>
            © {year} {SITE.name}
          </p>
        </div>

        <nav
          aria-label='Footer'
          className='flex flex-wrap items-center gap-x-6 gap-y-2'
        >
          <a
            href={SITE.github}
            target='_blank'
            rel='noopener noreferrer'
            className={`link-underline inline-flex min-h-[44px] items-center font-mono text-xs text-fg-muted hover:text-fg sm:min-h-0 ${focusRing}`}
          >
            GitHub
          </a>
          <a
            href={SITE.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className={`link-underline inline-flex min-h-[44px] items-center font-mono text-xs text-fg-muted hover:text-fg sm:min-h-0 ${focusRing}`}
          >
            LinkedIn
          </a>
          <a
            href='#top'
            className={`group inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors duration-200 hover:text-fg sm:min-h-0 ${focusRing}`}
          >
            <span>Back to top</span>
            <ArrowUpIcon
              size={14}
              className='transition-transform duration-200 group-hover:-translate-y-0.5'
            />
          </a>
        </nav>
      </div>
    </footer>
  )
}
