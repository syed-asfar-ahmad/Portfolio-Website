'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin, FaMoon, FaSun } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { useTheme } from '@/components/ThemeProvider'
import { useNavigationProgress } from '@/components/NavigationProgress'
import { basePath, LOGO_SRC } from '@/utils/constants'

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Skills', href: '/skills' },
  { name: 'Projects', href: '/projects' },
  { name: 'Experience', href: '/experience' },
  { name: 'Education', href: '/education' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
]

const socials = [
  { href: 'https://github.com/syed-asfar-ahmad', icon: FaGithub, label: 'GitHub' },
  {
    href: 'https://linkedin.com/in/syed-asfar-ahmad-bukhari',
    icon: FaLinkedin,
    label: 'LinkedIn',
  },
  { href: 'mailto:contact@syedasfar.com', icon: FaEnvelope, label: 'Email' },
]

const name = 'Syed Asfar Ahmad Bukhari'
const EASE = [0.22, 1, 0.36, 1] as const

const normalizePath = (path: string) => {
  if (!path) return '/'
  let normalized = path
  if (basePath && normalized.startsWith(basePath)) {
    normalized = normalized.slice(basePath.length) || '/'
  }
  normalized = normalized.replace(/\/+$/, '')
  return normalized || '/'
}

/* follows light / dark theme */
const glass =
  'border backdrop-blur-xl transition-all duration-300 border-gray-200/80 bg-white/75 dark:border-white/10 dark:bg-zinc-900/60'

const ThemeToggleButton = ({ small = false }: { small?: boolean }) => {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200/80 bg-white/60 text-gray-700 transition-colors hover:border-[#00ABFB]/60 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 ${
        small ? 'h-10 w-10' : 'h-11 w-11'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ y: 16, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -16, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.22 }}
          className="absolute"
        >
          {isDark ? (
            <FaMoon className="h-4 w-4 text-[#45c8ff]" />
          ) : (
            <FaSun className="h-4 w-4 text-amber-500" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pendingHref, setPendingHref] = useState<string | null>(null)
  const pathname = usePathname()
  const { startNavigation } = useNavigationProgress()

  const isRouteActive = (href: string) => normalizePath(pathname) === normalizePath(href)

  // desktop pill: moves instantly on click, before the new page loads
  const isPillActive = (href: string) =>
    pendingHref ? normalizePath(pendingHref) === normalizePath(href) : isRouteActive(href)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  useEffect(() => {
    setIsMenuOpen(false)
    setPendingHref(null)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)
  const resumeHref = `${basePath}/images/Resume/Syed Asfar Ahmad Bukhari - Resume.pdf`

  return (
    <>
      {/* dim backdrop (mobile) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeMenu}
            aria-hidden
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[3px] xl:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <div className="mx-auto w-full max-w-[84rem]">
          {/* =================== MOBILE / TABLET =================== */}
          <div className="xl:hidden">
            <div
              className={`pointer-events-auto flex items-center justify-between gap-2 rounded-2xl p-1.5 pr-2 ${glass} ${
                scrolled || isMenuOpen ? 'shadow-[0_16px_40px_-20px_rgba(0,0,0,0.35)]' : ''
              }`}
            >
              <Link
                href="/"
                onClick={() => {
                  startNavigation()
                  closeMenu()
                }}
                className="group flex min-w-0 flex-1 items-center gap-2.5"
              >
                <Image
                  src={LOGO_SRC}
                  alt={name}
                  width={44}
                  height={44}
                  priority
                  className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-white dark:ring-black"
                />
                {/* full name: shows as much as fits, grows with screen width */}
                <span className="min-w-0 flex-1 truncate whitespace-nowrap font-dancing text-[15px] leading-none text-gray-900 min-[400px]:text-[17px] sm:text-xl dark:text-white">
                  {name}
                </span>
              </Link>

              <div className="flex shrink-0 items-center gap-2">
                <ThemeToggleButton small />
                <button
                  type="button"
                  onClick={() => setIsMenuOpen((o) => !o)}
                  aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isMenuOpen}
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                    isMenuOpen
                      ? 'bg-[#00ABFB] text-white'
                      : 'border border-gray-200/80 bg-white/60 text-gray-800 dark:border-white/10 dark:bg-white/5 dark:text-white'
                  }`}
                >
                  <span className="relative block h-3.5 w-[18px]">
                    <span
                      className={`absolute left-0 block h-[2px] w-full rounded-full bg-current transition-all duration-300 ${
                        isMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                      }`}
                    />
                    <span
                      className={`absolute left-0 top-1/2 block h-[2px] w-full -translate-y-1/2 rounded-full bg-current transition-all duration-300 ${
                        isMenuOpen ? 'opacity-0' : 'opacity-100'
                      }`}
                    />
                    <span
                      className={`absolute left-0 block h-[2px] w-full rounded-full bg-current transition-all duration-300 ${
                        isMenuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>

            {/* dropdown card */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Navigation menu"
                  initial={{ opacity: 0, y: -14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  style={{ transformOrigin: 'top center' }}
                  className="pointer-events-auto mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-[1.75rem] border border-gray-200/80 bg-white/95 px-6 pb-5 pt-3 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.45)] backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-950/95 sm:px-8"
                >
                  <nav aria-label="Mobile navigation">
                    <ul>
                      {navItems.map((item, index) => {
                        const isActive = isRouteActive(item.href)
                        return (
                          <motion.li
                            key={item.name}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 + index * 0.04, duration: 0.4, ease: EASE }}
                          >
                            <Link
                              href={item.href}
                              onClick={() => {
                                startNavigation()
                                closeMenu()
                              }}
                              className="group flex items-center justify-between py-[1.05rem]"
                            >
                              <span
                                className={`font-serif text-[1.35rem] leading-none transition-all duration-300 group-hover:translate-x-1 group-active:translate-x-1 ${
                                  isActive
                                    ? 'text-[#00ABFB]'
                                    : 'text-gray-700 group-hover:text-gray-950 dark:text-gray-300 dark:group-hover:text-white'
                                }`}
                              >
                                {item.name}
                              </span>
                              {isActive ? (
                                <span className="mr-1 h-2 w-2 rounded-full bg-[#00ABFB]" />
                              ) : (
                                <FiArrowUpRight className="h-[18px] w-[18px] text-[#00ABFB] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                              )}
                            </Link>
                          </motion.li>
                        )
                      })}
                    </ul>
                  </nav>

                  {/* resume + socials */}
                  <div className="mt-1 flex items-center justify-between border-t border-gray-200/80 pt-4 dark:border-white/10">
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00ABFB]"
                    >
                      <FaDownload className="h-3.5 w-3.5" />
                      Resume
                      <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>

                    <div className="flex items-center gap-2">
                      {socials.map(({ href, icon: Icon, label }) => (
                        <a
                          key={label}
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200/80 text-gray-600 transition-colors hover:border-[#00ABFB]/50 hover:text-[#00ABFB] dark:border-white/10 dark:text-gray-300"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* =================== DESKTOP =================== */}
          <div className="hidden xl:grid xl:grid-cols-[1fr_auto_1fr] xl:items-center">
            <div className="pointer-events-auto justify-self-start">
              <Link
                href="/"
                onClick={() => {
                  setPendingHref('/')
                  startNavigation()
                }}
                className={`group flex items-center gap-3 rounded-full p-1.5 2xl:pr-5 ${glass} ${
                  scrolled ? 'shadow-[0_16px_40px_-20px_rgba(0,0,0,0.3)]' : ''
                }`}
              >
                <Image
                  src={LOGO_SRC}
                  alt={name}
                  width={44}
                  height={44}
                  priority
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-white dark:ring-black"
                />
                <span className="hidden whitespace-nowrap font-dancing text-xl text-gray-900 transition-colors group-hover:text-[#00ABFB] dark:text-white 2xl:block">
                  {name}
                </span>
              </Link>
            </div>

            <nav
              aria-label="Main navigation"
              className={`pointer-events-auto rounded-full p-1.5 ${glass} ${
                scrolled ? 'shadow-[0_18px_44px_-22px_rgba(0,0,0,0.3)]' : ''
              }`}
            >
              <ul className="flex items-center">
                {navItems.map((item) => {
                  const isActive = isPillActive(item.href)
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          setPendingHref(item.href)
                          startNavigation()
                        }}
                        className={`relative block whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                          isActive
                            ? 'text-white'
                            : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute inset-0 rounded-full bg-[#00ABFB] shadow-[0_8px_20px_-8px_rgba(0,171,251,0.9)]"
                            transition={{ type: 'spring', stiffness: 350, damping: 30, mass: 0.9 }}
                          />
                        )}
                        <span className="relative z-10">{item.name}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="pointer-events-auto col-start-3 flex items-center gap-2 justify-self-end">
              <ThemeToggleButton />
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-[#00ABFB] px-5 text-[13px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(0,171,251,0.9)] transition-all hover:bg-[#0098e0]"
              >
                <FaDownload className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                Resume
              </a>
            </div>
          </div>
        </div>
      </motion.header>
    </>
  )
}

export default Header