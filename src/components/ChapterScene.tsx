'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Artifact } from '@/types'
import ArtifactCard from './ArtifactCard'
import { useLanguage } from '@/contexts/LanguageContext'
import { getPeriodName, getEraColor } from '@/lib/utils'
import { useAccessibility } from '@/contexts/AccessibilityContext'

interface ChapterSceneProps {
  period: string
  artifacts: Artifact[]
  index: number
}

export default function ChapterScene({ period, artifacts, index }: ChapterSceneProps) {
  const { language, t } = useLanguage()
  const { reduceMotion } = useAccessibility()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  // Parallax effects for layers
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -50])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 50])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  // Get chapter-specific colors
  const periodColor = artifacts[0] ? getEraColor(artifacts[0].era) : '#b87333'

  // Group artifacts by era
  const groupedByEra = artifacts.reduce((acc, artifact) => {
    if (!acc[artifact.era]) {
      acc[artifact.era] = []
    }
    acc[artifact.era].push(artifact)
    return acc
  }, {} as Record<string, Artifact[]>)

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-32 overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 50%, ${periodColor}15, transparent 70%)`
      }}
    >
      {/* Background layers */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: y3, opacity: reduceMotion ? 1 : opacity }}
      >
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: periodColor }}
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: y2, opacity: reduceMotion ? 1 : opacity }}
      >
        <div 
          className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full blur-2xl opacity-20"
          style={{ background: periodColor }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4"
              style={{ color: periodColor }}>
            {getPeriodName(period, language)}
          </h2>
          
          <div className="flex items-center justify-center gap-4 text-muted">
            <span>{artifacts.length} {t('hiện vật', 'artifacts')}</span>
            <span>•</span>
            <span>{artifacts[0]?.yearStart} - {artifacts[artifacts.length - 1]?.yearStart}</span>
          </div>
        </motion.div>

        {/* Artifacts grouped by era */}
        {Object.entries(groupedByEra).map(([era, eraArtifacts], eraIndex) => (
          <div key={era} className="mb-24">
            <motion.h3
              className="text-3xl font-serif font-semibold mb-8 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              style={{ color: getEraColor(era) }}
            >
              {era}
            </motion.h3>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              style={{ y: reduceMotion ? 0 : y1 }}
            >
              {eraArtifacts.map((artifact, artifactIndex) => (
                <motion.div
                  key={artifact.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion ? 0 : artifactIndex * 0.1
                  }}
                >
                  <ArtifactCard artifact={artifact} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
