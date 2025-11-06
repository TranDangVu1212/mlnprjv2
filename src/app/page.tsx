'use client'

import { useState } from 'react'
import Hero from '@/components/Hero'
import TimelineView from '@/components/TimelineView'
import Navigation from '@/components/Navigation'
import FilterBar from '@/components/FilterBar'
import { FilterState } from '@/types'

// Default data ranges - will be replaced with actual data from JSON
const defaultPeriods = ['feudal', 'french-colonial', 'post-revolution', 'modern']
const defaultEras = [
  'Nhà Đinh',
  'Nhà Tiền Lê',
  'Nhà Lý',
  'Nhà Hồ',
  'Hậu Lê – Mạc – Lê Trung Hưng',
  'Tây Sơn',
  'Nhà Nguyễn',
]
const defaultYearRange: [number, number] = [970, 1990]

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    periods: [],
    eras: [],
    yearRange: defaultYearRange,
    searchTerm: '',
    materials: [],
  })

  return (
    <main className="relative min-h-screen">
      <Navigation />
      <Hero />
      
      {/* Filter Section */}
      <section className="relative z-10 -mt-16">
        <div className="container mx-auto px-4">
          <FilterBar
            onFilterChange={setFilters}
            periods={defaultPeriods}
            eras={defaultEras}
            yearRange={defaultYearRange}
          />
        </div>
      </section>

      <TimelineView />
    </main>
  )
}
