'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { NAV_LINKS, SITE } from '@/data/portfolio'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from '@/components/Icons'

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener('scroll', onStoreChange, { passive: true })
  return () => window.removeEventListener('scroll', onStoreChange)
}

function getScrollSnapshot() {
  return window.scrollY > 12
}

function getScrollServerSnapshot() {
  return false
}

function subscribeTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
  return () => observer.disconnect()
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark')
}

function getThemeServerSnapshot() {
  return false
}

function toggleTheme() {
  const root = document.documentElement
  const nextIsDark = root.classList.toggle('dark')

  try {
    localStorage.setItem('theme', nextIsDark ? 'dark' : 'light')
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions).
  }

  const themeMeta = document.querySelector('meta[name="theme-color"]')
  if (themeMeta) {
    themeMeta.setAttribute('content', nextIsDark ? '#0A0A0A' : '#FFFFFF')
  }
}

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

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollSnapshot,
    getScrollServerSnapshot,
  )
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  )

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.slice(1))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id)
          } else {
            visible.delete(entry.target.id)
          }
        }

        const current = sections.find((section) => visible.has(section.id))
        setActiveId(current ? current.id : '')
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      },
    )

    for (const section of sections) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const themeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme'
  const showSurface = scrolled || menuOpen

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-out ${
        showSurface
          ? 'border-border bg-nav-bg backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className='mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between px-5 sm:px-8 lg:px-10'>
        <a
          href='#top'
          onClick={() => setMenuOpen(false)}
          className={`inline-flex min-h-[44px] items-center rounded-sm font-sans text-[15px] font-semibold tracking-[0.06em] uppercase text-fg transition-opacity duration-200 hover:opacity-75 ${FOCUS_RING}`}
        >
          {renderWordmark()}
        </a>

        <div className='hidden items-center gap-7 md:flex'>
          <nav aria-label='Primary' className='flex items-center gap-7'>
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`link-underline rounded-sm py-1 text-sm transition-colors duration-200 ${
                    isActive
                      ? 'text-fg'
                      : 'text-fg-muted hover:text-fg'
                  } ${FOCUS_RING}`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <button
            type='button'
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={isDark}
            title={themeLabel}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border text-fg-muted transition-[background-color,border-color,color] duration-200 hover:bg-bg-secondary hover:text-fg ${FOCUS_RING}`}
          >
            <MoonIcon size={16} className='block [.dark_&]:hidden' />
            <SunIcon size={16} className='hidden [.dark_&]:block' />
          </button>
        </div>

        <div className='flex items-center gap-2 md:hidden'>
          <button
            type='button'
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={isDark}
            title={themeLabel}
            className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-border text-fg-muted transition-[background-color,border-color,color] duration-200 hover:bg-bg-secondary hover:text-fg ${FOCUS_RING}`}
          >
            <MoonIcon size={16} className='block [.dark_&]:hidden' />
            <SunIcon size={16} className='hidden [.dark_&]:block' />
          </button>

          <button
            ref={menuButtonRef}
            type='button'
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls='mobile-nav-menu'
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-border text-fg transition-[background-color,border-color,color] duration-200 hover:bg-bg-secondary ${FOCUS_RING}`}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      <div
        id='mobile-nav-menu'
        aria-hidden={!menuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out md:hidden ${
          menuOpen
            ? 'grid-rows-[1fr] border-t border-border bg-bg opacity-100'
            : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className='overflow-hidden'>
          <nav
            aria-label='Mobile navigation'
            className='mx-auto flex w-full max-w-[1120px] flex-col divide-y divide-border px-5 py-2 sm:px-8'
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={menuOpen ? undefined : -1}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between py-2 text-base transition-colors duration-200 ${
                    isActive
                      ? 'font-medium text-fg'
                      : 'text-fg-muted hover:text-fg'
                  } ${FOCUS_RING}`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      className='h-1.5 w-1.5 rounded-full bg-accent'
                      aria-hidden='true'
                    />
                  )}
                </a>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}
