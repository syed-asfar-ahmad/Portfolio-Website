'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import AnimatedBackground from '@/components/ui/AnimatedBackground'
import { basePath } from '@/utils/constants'

const aboutParagraphs = [
  'I am a Full Stack Developer with a background in Software Engineering and professional experience building modern web applications. I work across both frontend and backend, focusing on reliable, well structured solutions that are easy to use and scale effectively.',
  'Through real world projects, I have gained strong experience in designing complete application workflows, managing data efficiently, and implementing features that support collaboration and system reliability. I enjoy turning complex requirements into practical, well organized solutions.',
  'I am committed to continuous improvement and believe in writing clear, maintainable code that supports long term growth. My goal is to build meaningful digital products while refining my technical skills and professional approach.',
]

// Images: public/images/logos/1.jpeg ... 7.jpeg  (width x height)
const galleryImages = [
  { w: 960, h: 1280 },
  { w: 1280, h: 960 },
  { w: 960, h: 1280 },
  { w: 1280, h: 720 },
  { w: 1280, h: 1060 },
  { w: 1280, h: 769 },
  { w: 1280, h: 876 },
].map((d, i) => ({
  src: `${basePath}/images/logos/${i + 1}.jpeg`,
  alt: `Gallery photo ${i + 1}`,
  width: d.w,
  height: d.h,
}))

// Rows (image indexes, 0-based). Har row ki height barabar hoti hai => balanced outer box.
const desktopRows = [[0, 1, 2], [3, 4], [5, 6]]
const mobileRows = [[0, 2], [1, 4], [3], [5, 6]]

type AboutProps = { skipBackground?: boolean }

const About = ({ skipBackground = false }: AboutProps) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.06 })
  const [galleryRef, galleryInView] = useInView({ triggerOnce: true, threshold: 0.08 })
  const reduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const close = useCallback(() => setActiveIndex(null), [])
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % galleryImages.length)),
    []
  )
  const prev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length
      ),
    []
  )

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIndex, close, next, prev])

  const renderRows = (rows: number[][]) =>
    rows.map((row, rowIndex) => (
      <div key={rowIndex} className="flex items-start gap-2 sm:gap-3 md:gap-4">
        {row.map((index) => {
          const img = galleryImages[index]
          const ratio = img.width / img.height
          return (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.97 }}
              animate={galleryInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.08 * index,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ flex: `${ratio} 1 0%`, aspectRatio: `${img.width} / ${img.height}` }}
              className="group/item relative min-w-0 overflow-hidden rounded-xl border border-gray-200/70 bg-gray-100 shadow-[0_16px_40px_-28px_rgba(0,171,251,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ABFB] dark:border-zinc-700/70 dark:bg-zinc-800 sm:rounded-2xl"
              aria-label={`Open photo ${index + 1}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 group-hover/item:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/item:opacity-100" />
              <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[#00ABFB]/0 transition-all duration-500 group-hover/item:ring-[#00ABFB]/60 sm:rounded-2xl" />
            </motion.button>
          )
        })}
      </div>
    ))

  return (
    <section
      id="about"
      className={`relative overflow-hidden pb-14 sm:pb-16 md:pb-20 ${
        skipBackground ? 'bg-transparent' : 'bg-white dark:bg-black'
      } pt-2 sm:pt-4`}
    >
      {!skipBackground && <AnimatedBackground />}

      <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#00ABFB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-[#45c8ff]/8 blur-3xl" />

      <div className="container relative z-10 mx-auto px-3 sm:px-4 md:px-5">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-6xl"
        >
          <div className="mb-6 text-center sm:mb-10 md:mb-12">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mb-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#00ABFB] sm:mb-4 sm:text-xs sm:tracking-[0.35em]"
            >
              About
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mx-auto max-w-4xl text-[1.65rem] font-extrabold leading-[1.2] tracking-tight text-gray-900 dark:text-white sm:text-3xl md:text-5xl lg:text-6xl"
            >
              A little{' '}
              <span className="animate-gradient-flow bg-gradient-to-r from-[#00ABFB] via-[#45c8ff] to-[#00ABFB] bg-[length:200%_auto] bg-clip-text text-transparent">
                about me
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-gray-500 dark:text-gray-300 sm:mt-5 sm:max-w-2xl sm:text-base"
            >
              Full Stack Developer focused on clean code and scalable web applications.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-xl border border-gray-200/70 bg-white/75 shadow-[0_24px_60px_-36px_rgba(0,171,251,0.35)] backdrop-blur-xl dark:border-zinc-700/70 dark:bg-zinc-900/70 sm:rounded-[1.75rem]"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#00ABFB]/10 blur-3xl transition-transform duration-700 group-hover:scale-110" />

            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/11] lg:aspect-auto lg:min-h-[26rem]">
                <Image
                  src={`${basePath}/images/logos/ABOUT.jpg`}
                  alt="Syed Asfar Ahmad Bukhari"
                  fill
                  className="object-cover object-[70%_38%] transition-transform duration-700 group-hover:scale-[1.03] sm:object-[68%_36%] lg:object-[65%_34%]"
                  sizes="(max-width: 1024px) 100vw, 540px"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/10" />
              </div>

              <div className="relative flex flex-col justify-center p-4 sm:p-6 md:p-8 lg:p-9">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#00ABFB] sm:text-[11px]">
                  Profile
                </p>
                <h2 className="mt-2 text-xl font-bold text-gray-900 dark:text-white sm:text-2xl md:text-[1.65rem]">
                  Syed Asfar Ahmad Bukhari
                </h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Software Engineer · Full Stack Developer
                </p>

                <div className="my-5 h-px bg-gradient-to-r from-[#00ABFB]/35 via-gray-200/80 to-transparent dark:via-zinc-700/80 sm:my-6" />

                <div className="space-y-4 sm:space-y-5">
                  {aboutParagraphs.map((paragraph, index) => (
                    <motion.p
                      key={paragraph.slice(0, 24)}
                      initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        duration: 0.45,
                        delay: 0.28 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="text-[13px] leading-[1.8] text-gray-600 dark:text-gray-300 sm:text-[15px] sm:leading-[1.85]"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ---------- Gallery ---------- */}
          <div ref={galleryRef} className="mt-12 sm:mt-16 md:mt-20">
            <div className="mb-6 text-center sm:mb-8">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#00ABFB] sm:text-xs sm:tracking-[0.35em]">
                Gallery
              </p>
              <h3 className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
                Moments &{' '}
                <span className="animate-gradient-flow bg-gradient-to-r from-[#00ABFB] via-[#45c8ff] to-[#00ABFB] bg-[length:200%_auto] bg-clip-text text-transparent">
                  memories
                </span>
              </h3>
            </div>

            {/* Mobile layout */}
            <div className="flex flex-col gap-2 sm:gap-3 md:hidden">
              {renderRows(mobileRows)}
            </div>

            {/* Desktop layout */}
            <div className="hidden flex-col gap-4 md:flex">
              {renderRows(desktopRows)}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ---------- Lightbox ---------- */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20 sm:right-6 sm:top-6"
            >
              ✕
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Previous"
              className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-[#00ABFB] sm:left-6"
            >
              ‹
            </button>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[75vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[activeIndex].src}
                alt={galleryImages[activeIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Next"
              className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-[#00ABFB] sm:right-6"
            >
              ›
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-xs text-white">
              {activeIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default About