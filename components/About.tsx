const ABOUT_FACTS = [
  { label: 'Location', value: 'Sri Lanka' },
  { label: 'Technical focus', value: 'Full-Stack Web, APIs & AI' },
  { label: 'Current interests', value: 'Real-time apps & ML tooling' },
  { label: 'Availability', value: 'Open to job opportunities' },
] as const

export default function About() {
  return (
    <section
      id='about'
      aria-labelledby='about-heading'
      className='scroll-mt-16 border-t border-border bg-bg-secondary py-20 sm:py-24 lg:py-28 md:flex md:min-h-[100svh] md:flex-col md:justify-center'
    >
      <div className='mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <div className='grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14'>
          <div className='lg:col-span-7'>
            <p className='font-mono text-xs uppercase tracking-[0.12em] text-fg-on-secondary tabular-nums'>
              01 / ABOUT
            </p>
            <h2
              id='about-heading'
              className='mt-3 text-[clamp(1.85rem,3.4vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-fg text-balance'
            >
              Practical engineering, built end to end.
            </h2>

            <div className='mt-6 max-w-[58ch] space-y-4 text-base leading-[1.7] text-fg-on-secondary'>
              <p>
                I&apos;m <strong className='font-medium text-fg'>Theju</strong>{' '}
                (Thesigan Yogarasa), a full-stack developer based in Sri Lanka.
                I turn practical product ideas into dependable web software with
                clean architecture behind the scenes and clarity on screen.
              </p>
              <p>
                My work spans React, Next.js, TypeScript, Node.js, and MongoDB,
                covering responsive interfaces, backend APIs, real-time
                collaboration with Socket.io and Yjs, and focused AI workflows.
              </p>
              <p className='text-fg'>
                I learn by shipping real software and refining the details
                through use.
              </p>
            </div>
          </div>

          <aside
            aria-label='Overview facts'
            className='rounded-2xl border border-border bg-bg p-6 sm:p-7 lg:col-span-5'
          >
            <p className='font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted'>
              OVERVIEW
            </p>
            <dl className='mt-4 divide-y divide-border border-t border-border'>
              {ABOUT_FACTS.map((item) => (
                <div
                  key={item.label}
                  className='flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4'
                >
                  <dt className='font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted'>
                    {item.label}
                  </dt>
                  <dd className='text-sm font-medium text-fg sm:text-right'>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
