'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useSyncExternalStore } from 'react'
import { LOGO_SRC } from '@/utils/constants'

const EASE = [0.22, 1, 0.36, 1] as const

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark')
}

function getThemeServerSnapshot() {
  return true
}

export default function PageLoader() {
  const isDark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getThemeServerSnapshot)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center ${
        isDark ? 'bg-black' : 'bg-white'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      {/* very soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00ABFB]/10 blur-3xl"
      />

      <div className="relative flex flex-col items-center">
        {/* logo + ring */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full border-2 border-[#00ABFB]/15 border-t-[#00ABFB]"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Image
              src={LOGO_SRC}
              alt=""
              width={64}
              height={64}
              priority
              className="h-16 w-16 rounded-full object-cover"
            />
          </motion.div>
        </div>

        {/* name */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5, ease: EASE }}
          className="mt-7 text-center font-dancing text-2xl text-gray-900 dark:text-white sm:text-3xl"
        >
          Syed Asfar Ahmad Bukhari
        </motion.p>

        {/* progress line */}
        <div className="mt-5 h-[2px] w-40 overflow-hidden rounded-full bg-gray-200 dark:bg-zinc-800">
          <motion.div
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#00ABFB] to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}