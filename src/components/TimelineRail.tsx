'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Artifact } from '@/types'
import { getPeriodName, getEraColor } from '@/lib/utils'
import { useLanguage } from '@/contexts/LanguageContext'

interface TimelineRailProps {
  periods: string[]
  artifacts: Artifact[]
}

export default function TimelineRail({ periods, artifacts }: TimelineRailProps) {
  const { language } = useLanguage()
  const { scrollYProgress } = useScroll()
  const [activePeriod, setActivePeriod] = useState(0)

  // Group artifacts by period for timeline markers
  const periodMarkers = periods.map((period) => {
    const periodArtifacts = artifacts.filter((a) => a.period === period)
    return {
      period,
      count: periodArtifacts.length,
      yearStart: periodArtifacts[0]?.yearStart || 0,
      yearEnd: periodArtifacts[periodArtifacts.length - 1]?.yearStart || 0,
      color: getEraColor(periodArtifacts[0]?.era || ''),
    }
  })

  const scrollToSection = (index: number) => {
    const section = document.querySelectorAll('section')[index + 1] // +1 to skip hero
    section?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-64 bg-muted/20">
          <motion.div
            className="w-full bg-copper-gold origin-top"
            style={{ scaleY: scrollYProgress }}
          />
        </div>

        {/* Period markers */}
        <div className="relative space-y-16">
          {periodMarkers.map((marker, index) => (
            <motion.button
              key={marker.period}
              onClick={() => scrollToSection(index)}
              className="relative group"
              whileHover={{ scale: 1.2 }}
              onHoverStart={() => setActivePeriod(index)}
            >
              {/* Dot */}
              <div
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  activePeriod === index ? 'scale-125' : ''
                }`}
                style={{
                  borderColor: marker.color,
                  backgroundColor: activePeriod === index ? marker.color : 'transparent',
                }}
              />

              {/* Tooltip */}
              <motion.div
                className="absolute left-8 top-1/2 -translate-y-1/2 glass-panel px-3 py-2 rounded-lg whitespace-nowrap pointer-events-none"
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
                style={{ borderColor: marker.color, borderWidth: 1 }}
              >
                <div className="text-sm font-semibold" style={{ color: marker.color }}>
                  {getPeriodName(marker.period, language)}
                </div>
                <div className="text-xs text-muted">
                  {marker.yearStart} - {marker.yearEnd}
                </div>
                <div className="text-xs text-muted/60">{marker.count} artifacts</div>
              </motion.div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
