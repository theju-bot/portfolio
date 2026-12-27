import { STACK_CATEGORIES } from '@/data/portfolio'

export default function Skills() {
  return (
    <section
      id='stack'
      aria-labelledby='stack-heading'
      className='scroll-mt-16 border-t border-border py-20 sm:py-24 lg:py-28 md:flex md:min-h-[100svh] md:flex-col md:justify-center'
    >
      <div className='mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <p className='font-mono text-xs uppercase tracking-[0.12em] text-fg-muted tabular-nums'>
          03 / STACK
        </p>
        <h2
          id='stack-heading'
          className='mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.025em] text-fg'
        >
          Technical stack.
        </h2>

        <div className='mt-10 divide-y divide-border border-y border-border'>
          {STACK_CATEGORIES.map((category) => (
            <div
              key={category.label}
              className='grid grid-cols-1 gap-4 py-6 sm:py-7 md:grid-cols-12 md:gap-8'
            >
              <h3 className='text-sm font-medium text-fg md:col-span-4 md:pt-1.5'>
                {category.label}
              </h3>
              <ul className='flex flex-wrap gap-2 md:col-span-8'>
                {category.items.map((item) => (
                  <li
                    key={item}
                    className='rounded-md border border-border bg-bg-secondary px-3 py-1.5 text-sm leading-none text-fg-on-secondary'
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className='mt-6 font-mono text-xs text-fg-muted'>
          Tools and technologies used across shipped projects and active
          development.
        </p>
      </div>
    </section>
  )
}
