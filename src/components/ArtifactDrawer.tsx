'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { Artifact } from '@/types'
import { useLanguage } from '@/contexts/LanguageContext'
import { getEraColor } from '@/lib/utils'
import { useState } from 'react'

interface ArtifactDrawerProps {
  artifact: Artifact
  isOpen: boolean
  onClose: () => void
}

export default function ArtifactDrawer({ artifact, isOpen, onClose }: ArtifactDrawerProps) {
  const { language, t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'story' | 'design' | 'gallery' | 'sources'>('story')
  const [galleryIndex, setGalleryIndex] = useState(0)
  const eraColor = getEraColor(artifact.era)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const tabs = [
    { id: 'story', label: t('Câu chuyện', 'Story') },
    { id: 'design', label: t('Thiết kế', 'Design') },
    { id: 'gallery', label: t('Bộ ảnh', 'Gallery') },
    { id: 'sources', label: t('Tư liệu', 'Sources') },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-0 top-0 bottom-0 w-full md:w-3/4 lg:w-2/3 xl:w-1/2 glass-panel z-50 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 glass-panel border-b border-muted/20 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted mb-2">
                    <span className="px-2 py-1 rounded-full text-xs font-medium"
                          style={{ backgroundColor: `${eraColor}20`, color: eraColor }}>
                      {artifact.era}
                    </span>
                    <span>•</span>
                    <span>{artifact.year}</span>
                  </div>
                  <h2 className="text-3xl font-serif font-bold" style={{ color: eraColor }}>
                    {language === 'vi' ? artifact.titleVietnamese : artifact.title}
                  </h2>
                </div>
                
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-frame/60 transition"
                  aria-label={t('Đóng', 'Close')}
                >
                  <X size={24} />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                      activeTab === tab.id
                        ? 'bg-copper-gold text-bg'
                        : 'bg-frame/40 text-muted hover:bg-frame/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {activeTab === 'story' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden">
                    <Image
                      src={artifact.images.thumbnail}
                      alt={artifact.titleVietnamese}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="prose prose-invert max-w-none">
                    <h3 className="text-xl font-serif font-semibold mb-3" style={{ color: eraColor }}>
                      {t('Vì sao quan trọng', 'Why it mattered')}
                    </h3>
                    <p className="text-text/80 leading-relaxed">
                      {artifact.description}
                    </p>
                  </div>

                  {/* Educational blocks would go here */}
                </motion.div>
              )}

              {activeTab === 'design' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-serif font-semibold" style={{ color: eraColor }}>
                    {t('Giải mã thiết kế', 'Design Analysis')}
                  </h3>
                  <p className="text-text/80">
                    {t(
                      'Phân tích chi tiết về chữ viết, biểu tượng và ý nghĩa thiết kế...',
                      'Detailed analysis of inscriptions, symbols, and design meaning...'
                    )}
                  </p>
                </motion.div>
              )}

              {activeTab === 'gallery' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-frame/40">
                    <Image
                      src={artifact.images.gallery[galleryIndex] || artifact.images.thumbnail}
                      alt={`${artifact.titleVietnamese} - ${galleryIndex + 1}`}
                      fill
                      className="object-contain"
                    />

                    {artifact.images.gallery.length > 1 && (
                      <>
                        <button
                          onClick={() => setGalleryIndex((prev) => Math.max(0, prev - 1))}
                          disabled={galleryIndex === 0}
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-bg/80 disabled:opacity-30"
                        >
                          <ChevronLeft size={24} />
                        </button>
                        <button
                          onClick={() => setGalleryIndex((prev) => Math.min(artifact.images.gallery.length - 1, prev + 1))}
                          disabled={galleryIndex === artifact.images.gallery.length - 1}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-bg/80 disabled:opacity-30"
                        >
                          <ChevronRight size={24} />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex justify-center gap-2">
                    {artifact.images.gallery.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setGalleryIndex(idx)}
                        className={`w-2 h-2 rounded-full transition ${
                          idx === galleryIndex ? 'bg-copper-gold w-8' : 'bg-muted/40'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'sources' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-serif font-semibold" style={{ color: eraColor }}>
                    {t('Tài liệu tham khảo', 'References')}
                  </h3>
                  <p className="text-text/60 text-sm">
                    {t('Nguồn và tài liệu liên quan...', 'Sources and related materials...')}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
