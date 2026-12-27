import { STACK_CATEGORIES } from '@/data/portfolio'
import { TechIcon } from '@/components/TechIcons'

export default function Skills() {
  const totalSkills = STACK_CATEGORIES.reduce(
    (sum, category) => sum + category.items.length,
    0,
  )

  return (
    <section
      id='stack'
      aria-labelledby='stack-heading'
      className='scroll-mt-16 border-t border-border bg-bg-secondary py-20 sm:py-24 lg:py-28 md:flex md:min-h-[100svh] md:flex-col md:justify-center'
    >
      <div className='mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-10'>
        <div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <p className='font-mono text-xs uppercase tracking-[0.12em] text-fg-on-secondary tabular-nums'>
              03 / STACK
            </p>
            <h2
              id='stack-heading'
              className='mt-3 text-[clamp(1.85rem,3.4vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-fg'
            >
              Technical stack.
            </h2>
          </div>

          <p className='font-mono text-xs text-fg-on-secondary tabular-nums'>
            {totalSkills} technologies across {STACK_CATEGORIES.length} areas
          </p>
        </div>

        <div className='mt-10 border-b border-border'>
          {STACK_CATEGORIES.map((category) => (
            <div
              key={category.label}
              className='grid grid-cols-1 gap-4 border-t border-border py-6 sm:py-7 md:grid-cols-12 md:gap-8'
            >
              <div className='md:col-span-3 md:pt-1.5'>
                <h3 className='text-sm font-medium text-fg'>
                  {category.label}
                </h3>
                <p className='mt-1 font-mono text-[11px] text-fg-on-secondary tabular-nums'>
                  {category.items.length} tools
                </p>
              </div>
              <ul className='flex flex-wrap gap-2 md:col-span-9'>
                {category.items.map((item) => (
                  <li
                    key={item}
                    className='inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-2 text-sm leading-none text-fg transition-colors duration-200 hover:border-fg/25'
                  >
                    <TechIcon
                      name={item}
                      className='shrink-0 text-fg-muted'
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className='mt-6 font-mono text-xs text-fg-on-secondary'>
          Tools and technologies used across shipped projects and active
          development.
        </p>
      </div>
    </section>
  )
}
