'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { FilterState } from '@/types'
import { getPeriodName } from '@/lib/utils'

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void
  periods: string[]
  eras: string[]
  yearRange: [number, number]
}

export default function FilterBar({ onFilterChange, periods, eras, yearRange }: FilterBarProps) {
  const { t, language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPeriods, setSelectedPeriods] = useState<string[]>([])
  const [selectedEras, setSelectedEras] = useState<string[]>([])
  const [currentYearRange, setCurrentYearRange] = useState<[number, number]>(yearRange)
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])

  const materials = [
    { id: 'copper', vi: 'Đồng', en: 'Copper' },
    { id: 'silver', vi: 'Bạc', en: 'Silver' },
    { id: 'gold', vi: 'Vàng', en: 'Gold' },
    { id: 'paper', vi: 'Giấy', en: 'Paper' },
    { id: 'polymer', vi: 'Polymer', en: 'Polymer' },
  ]

  useEffect(() => {
    const filters: FilterState = {
      periods: selectedPeriods,
      eras: selectedEras,
      yearRange: currentYearRange,
      searchTerm,
      materials: selectedMaterials,
    }
    onFilterChange(filters)
  }, [selectedPeriods, selectedEras, currentYearRange, searchTerm, selectedMaterials])

  const handlePeriodToggle = (period: string) => {
    setSelectedPeriods((prev) =>
      prev.includes(period) ? prev.filter((p) => p !== period) : [...prev, period]
    )
  }

  const handleEraToggle = (era: string) => {
    setSelectedEras((prev) =>
      prev.includes(era) ? prev.filter((e) => e !== era) : [...prev, era]
    )
  }

  const handleMaterialToggle = (material: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(material) ? prev.filter((m) => m !== material) : [...prev, material]
    )
  }

  const handleReset = () => {
    setSearchTerm('')
    setSelectedPeriods([])
    setSelectedEras([])
    setCurrentYearRange(yearRange)
    setSelectedMaterials([])
  }

  const activeFilterCount =
    selectedPeriods.length +
    selectedEras.length +
    selectedMaterials.length +
    (searchTerm ? 1 : 0) +
    (currentYearRange[0] !== yearRange[0] || currentYearRange[1] !== yearRange[1] ? 1 : 0)

  return (
    <div className="sticky top-20 z-30 mb-8">
      {/* Compact bar */}
      <div className="glass-panel p-4">
        <div className="flex items-center gap-4">
          {/* Search input */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={20} />
            <input
              type="text"
              placeholder={t('Tìm kiếm hiện vật...', 'Search artifacts...')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2 bg-frame/60 border border-muted/20 rounded-lg text-text placeholder:text-muted focus:outline-none focus:border-copper-gold transition"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text transition"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`relative px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
              isOpen
                ? 'bg-copper-gold text-bg'
                : 'bg-frame/60 text-text hover:bg-frame/80'
            }`}
          >
            <SlidersHorizontal size={20} />
            <span className="hidden md:inline">{t('Bộ lọc', 'Filters')}</span>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-fintech-blue rounded-full text-xs flex items-center justify-center text-white font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Reset */}
          {activeFilterCount > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleReset}
              className="px-3 py-2 text-sm text-muted hover:text-copper-gold transition"
            >
              {t('Xóa bộ lọc', 'Clear')}
            </motion.button>
          )}
        </div>
      </div>

      {/* Expanded filters */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-panel mt-2 overflow-hidden"
          >
            <div className="p-6 space-y-6">
              {/* Periods */}
              <div>
                <h3 className="text-sm font-semibold mb-3 text-copper-gold">
                  {t('Thời kỳ', 'Period')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {periods.map((period) => (
                    <button
                      key={period}
                      onClick={() => handlePeriodToggle(period)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                        selectedPeriods.includes(period)
                          ? 'bg-copper-gold text-bg'
                          : 'bg-frame/40 text-text hover:bg-frame/60'
                      }`}
                    >
                      {getPeriodName(period, language)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Eras */}
              <div>
                <h3 className="text-sm font-semibold mb-3 text-copper-gold">
                  {t('Triều đại', 'Era')}
                </h3>
                <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                  {eras.map((era) => (
                    <button
                      key={era}
                      onClick={() => handleEraToggle(era)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition ${
                        selectedEras.includes(era)
                          ? 'bg-fintech-blue text-white'
                          : 'bg-frame/40 text-text hover:bg-frame/60'
                      }`}
                    >
                      {era}
                    </button>
                  ))}
                </div>
              </div>

              {/* Materials */}
              <div>
                <h3 className="text-sm font-semibold mb-3 text-copper-gold">
                  {t('Chất liệu', 'Material')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {materials.map((material) => (
                    <button
                      key={material.id}
                      onClick={() => handleMaterialToggle(material.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition ${
                        selectedMaterials.includes(material.id)
                          ? 'bg-silver-gray text-bg'
                          : 'bg-frame/40 text-text hover:bg-frame/60'
                      }`}
                    >
                      {language === 'vi' ? material.vi : material.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* Year Range */}
              <div>
                <h3 className="text-sm font-semibold mb-3 text-copper-gold">
                  {t('Khoảng năm', 'Year Range')}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min={yearRange[0]}
                      max={yearRange[1]}
                      value={currentYearRange[0]}
                      onChange={(e) =>
                        setCurrentYearRange([parseInt(e.target.value), currentYearRange[1]])
                      }
                      className="flex-1"
                    />
                    <span className="text-sm font-mono w-16 text-right">{currentYearRange[0]}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min={yearRange[0]}
                      max={yearRange[1]}
                      value={currentYearRange[1]}
                      onChange={(e) =>
                        setCurrentYearRange([currentYearRange[0], parseInt(e.target.value)])
                      }
                      className="flex-1"
                    />
                    <span className="text-sm font-mono w-16 text-right">{currentYearRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
