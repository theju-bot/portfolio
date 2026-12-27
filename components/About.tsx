const ABOUT_META = [
  { label: 'Location', value: 'Sri Lanka' },
  { label: 'Engineering', value: 'Frontend to database' },
  { label: 'Interests', value: 'Web & AI products' },
] as const

export default function About() {
  return (
    <section
      id='about'
      aria-labelledby='about-heading'
      className='scroll-mt-16 border-t border-border py-20 sm:py-24 lg:py-28 md:flex md:min-h-[100svh] md:flex-col md:justify-center'
    >
      <div className='mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <div className='grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12'>
          <div className='lg:col-span-4'>
            <p className='font-mono text-xs uppercase tracking-[0.12em] text-fg-muted tabular-nums'>
              01 / ABOUT
            </p>
            <h2
              id='about-heading'
              className='mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.025em] text-fg text-balance'
            >
              Practical engineering, built end to end.
            </h2>
          </div>

          <div className='lg:col-span-8'>
            <div className='max-w-[65ch] space-y-5 text-base leading-[1.7] text-fg-on-secondary'>
              <p>
                I&apos;m <strong className='font-medium text-fg'>Theju</strong>{' '}
                (Thesigan Yogarasa), a full-stack developer based in Sri Lanka.
                I enjoy turning real product problems into reliable, easy-to-use
                web software, caring as much about clean architecture behind the
                scenes as clarity on the screen.
              </p>
              <p>
                Across my projects, I work end to end, building responsive
                interfaces in React, Next.js, and TypeScript alongside backend
                APIs, authentication, and data modeling with Node.js and
                MongoDB. I also build real-time collaboration with Socket.io and
                Yjs, plus practical AI integrations designed to save time inside
                real workflows.
              </p>
              <p>
                Most of what I know comes from shipping software, iterating on
                details, and solving problems in public through code. I&apos;m
                looking for job opportunities where I can contribute with
                steady ownership and keep growing alongside thoughtful teams.
              </p>
            </div>

            <dl className='mt-10 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-3'>
              {ABOUT_META.map((item) => (
                <div key={item.label}>
                  <dt className='font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted'>
                    {item.label}
                  </dt>
                  <dd className='mt-1.5 text-sm font-medium text-fg'>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
