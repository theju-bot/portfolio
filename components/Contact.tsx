import { SITE } from '@/data/portfolio'
import { ArrowUpRightIcon } from '@/components/Icons'

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/theju-bot',
    href: SITE.github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'thesigan-yogarasa',
    href: SITE.linkedin,
    external: true,
  },
] as const

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

export default function Contact() {
  return (
    <section
      id='contact'
      aria-labelledby='contact-heading'
      className='scroll-mt-20 border-t border-border py-24 sm:py-28 lg:py-32'
    >
      <div className='mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <div className='max-w-3xl'>
          <p className='font-mono text-xs uppercase tracking-[0.12em] text-fg-muted tabular-nums'>
            04 / CONTACT
          </p>
          <h2
            id='contact-heading'
            className='mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-fg text-balance'
          >
            Let&apos;s build something worthwhile.
          </h2>
          <p className='mt-5 max-w-[54ch] text-base leading-[1.65] text-fg-muted sm:text-lg'>
            I&apos;m open to job opportunities, collaborations, and
            interesting projects.
          </p>

          <div className='mt-8'>
            <a
              href={`mailto:${SITE.email}`}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity duration-200 hover:opacity-90 ${focusRing}`}
            >
              <span>{SITE.email}</span>
              <ArrowUpRightIcon size={16} />
            </a>
          </div>
        </div>

        <ul className='mt-14 divide-y divide-border border-y border-border'>
          {CONTACT_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={`group flex min-h-[56px] items-center justify-between gap-4 py-4 transition-colors duration-200 ${focusRing}`}
              >
                <span className='text-sm font-medium text-fg transition-colors duration-200 group-hover:text-accent'>
                  {link.label}
                </span>
                <span className='inline-flex items-center gap-2 font-mono text-xs text-fg-muted transition-colors duration-200 group-hover:text-fg sm:text-sm'>
                  <span>{link.value}</span>
                  <ArrowUpRightIcon
                    size={15}
                    className='shrink-0 text-fg-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent'
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
