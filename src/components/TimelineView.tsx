'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import currencyData from '@/../data/currency_data.json'
import ChapterScene from './ChapterScene'
import TimelineRail from './TimelineRail'
import { CurrencyData } from '@/types'

export default function TimelineView() {
  const [data, setData] = useState<CurrencyData | null>(null)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    setData(currencyData as CurrencyData)
  }, [])

  if (!data) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  const periods = ['feudal', 'french-colonial', 'post-revolution', 'modern']

  return (
    <div id="timeline" className="relative">
      <TimelineRail periods={periods} artifacts={data.artifacts} />
      
      {periods.map((period, index) => (
        <ChapterScene
          key={period}
          period={period}
          artifacts={data.groupedByPeriod[period] || []}
          index={index}
        />
      ))}
    </div>
  )
}
