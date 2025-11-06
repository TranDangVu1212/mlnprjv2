'use client'

import { useState } from 'react'
import { LayoutGrid, BarChart3, Camera, HelpCircle, GitCompare, Filter } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

interface FeatureShowcaseProps {
  onOpenGallery?: () => void
  onOpenDataLens?: () => void
  onOpenQuiz?: () => void
  onOpenCompare?: () => void
  onToggleFilter?: () => void
}

const features = [
  {
    id: 'gallery3d',
    icon: Camera,
    titleVi: 'Phòng Trưng Bày 3D',
    titleEn: '3D Gallery',
    descVi: 'Khám phá hiện vật trong không gian 3D tương tác',
    descEn: 'Explore artifacts in interactive 3D space',
    color: 'copper-gold',
    action: 'onOpenGallery',
  },
  {
    id: 'datalens',
    icon: BarChart3,
    titleVi: 'Ống Kính Dữ Liệu',
    titleEn: 'Data Lens',
    descVi: 'Trực quan hóa dữ liệu với biểu đồ tương tác',
    descEn: 'Visualize data with interactive charts',
    color: 'fintech-blue',
    action: 'onOpenDataLens',
  },
  {
    id: 'quiz',
    icon: HelpCircle,
    titleVi: 'Kiểm Tra Kiến Thức',
    titleEn: 'Knowledge Quiz',
    descVi: 'Trắc nghiệm giáo dục về lịch sử tiền tệ',
    descEn: 'Educational quiz on currency history',
    color: 'purple-500',
    action: 'onOpenQuiz',
  },
  {
    id: 'compare',
    icon: GitCompare,
    titleVi: 'So Sánh Hiện Vật',
    titleEn: 'Compare Artifacts',
    descVi: 'Đặt các hiện vật cạnh nhau để so sánh',
    descEn: 'Place artifacts side-by-side for comparison',
    color: 'silver-gray',
    action: 'onOpenCompare',
  },
  {
    id: 'filter',
    icon: Filter,
    titleVi: 'Lọc & Tìm Kiếm',
    titleEn: 'Filter & Search',
    descVi: 'Tìm kiếm theo period, era, material, năm',
    descEn: 'Search by period, era, material, year',
    color: 'green-500',
    action: 'onToggleFilter',
  },
  {
    id: 'grid',
    icon: LayoutGrid,
    titleVi: 'Chế Độ Xem',
    titleEn: 'View Modes',
    descVi: 'Timeline, Grid, Map, hoặc Gallery',
    descEn: 'Timeline, Grid, Map, or Gallery',
    color: 'orange-500',
    action: null,
  },
]

export default function FeatureShowcase({
  onOpenGallery,
  onOpenDataLens,
  onOpenQuiz,
  onOpenCompare,
  onToggleFilter,
}: FeatureShowcaseProps) {
  const { t, language } = useLanguage()
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const handleClick = (actionName: string | null) => {
    if (!actionName) return
    
    const actions: { [key: string]: (() => void) | undefined } = {
      onOpenGallery,
      onOpenDataLens,
      onOpenQuiz,
      onOpenCompare,
      onToggleFilter,
    }

    const action = actions[actionName]
    if (action) action()
  }

  return (
    <div className="my-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-copper-gold mb-4">
          {t('Trải Nghiệm Tương Tác', 'Interactive Experience')}
        </h2>
        <p className="text-muted max-w-2xl mx-auto">
          {t(
            'Khám phá bộ sưu tập với các công cụ tương tác và trực quan hóa dữ liệu hiện đại',
            'Explore the collection with interactive tools and modern data visualization'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          const title = language === 'vi' ? feature.titleVi : feature.titleEn
          const desc = language === 'vi' ? feature.descVi : feature.descEn
          const isHovered = hoveredId === feature.id

          return (
            <motion.button
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(feature.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleClick(feature.action)}
              disabled={!feature.action}
              className={`glass-panel p-6 text-left transition-all group ${
                feature.action
                  ? 'hover:scale-105 hover:shadow-xl cursor-pointer'
                  : 'opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-lg bg-${feature.color}/10 group-hover:bg-${feature.color}/20 transition`}
                >
                  <Icon className={`text-${feature.color}`} size={28} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-serif font-bold mb-2 text-text group-hover:text-copper-gold transition">
                    {title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{desc}</p>

                  {isHovered && feature.action && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mt-3 text-fintech-blue text-sm font-semibold"
                    >
                      {t('Nhấn để mở →', 'Click to open →')}
                    </motion.div>
                  )}

                  {!feature.action && (
                    <div className="mt-3 text-xs text-muted/60">
                      {t('Sắp ra mắt', 'Coming soon')}
                    </div>
                  )}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
