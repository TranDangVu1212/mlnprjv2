'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, ArrowLeftRight, Download } from 'lucide-react'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { Artifact } from '@/types'

interface CompareTrayProps {
  isOpen: boolean
  onClose: () => void
  selectedArtifacts: Artifact[]
  onRemoveArtifact: (id: string) => void
  onAddMore: () => void
}

export default function CompareTray({
  isOpen,
  onClose,
  selectedArtifacts,
  onRemoveArtifact,
  onAddMore,
}: CompareTrayProps) {
  const { t, language } = useLanguage()

  const handleExport = () => {
    // Create comparison table for export
    const headers = [
      t('Tên hiện vật', 'Artifact Name'),
      t('Niên đại', 'Period'),
      t('Triều đại', 'Era'),
      t('Chất liệu', 'Material'),
      t('Kích thước', 'Dimensions'),
    ]

    const rows = selectedArtifacts.map((artifact) => [
      artifact.titleVietnamese || artifact.title,
      `${artifact.yearStart}-${artifact.yearEnd || t('nay', 'present')}`,
      artifact.era,
      artifact.tags.find(tag => tag.toLowerCase().includes('đồng') || tag.toLowerCase().includes('giấy') || tag.toLowerCase().includes('polymer')) || 'N/A',
      'N/A', // dimensions not in current data structure
    ])

    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `comparison_${Date.now()}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const comparisonFields = [
    { key: 'period', label: { vi: 'Thời kỳ', en: 'Period' } },
    { key: 'era', label: { vi: 'Triều đại', en: 'Dynasty' } },
    { key: 'year', label: { vi: 'Niên đại', en: 'Year' } },
    { key: 'tags', label: { vi: 'Phân loại', en: 'Tags' } },
    { key: 'description', label: { vi: 'Mô tả', en: 'Description' } },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          />

          {/* Tray */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-b from-bg to-bg/95 border-t border-frame/60 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-bg/95 backdrop-blur-md border-b border-frame/60 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ArrowLeftRight className="text-copper-gold" size={24} />
                  <h2 className="text-2xl font-serif font-bold text-copper-gold">
                    {t('So sánh hiện vật', 'Compare Artifacts')}
                  </h2>
                  <span className="px-3 py-1 bg-fintech-blue/20 text-fintech-blue rounded-full text-sm font-semibold">
                    {selectedArtifacts.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {selectedArtifacts.length >= 2 && (
                    <button
                      onClick={handleExport}
                      className="flex items-center gap-2 px-4 py-2 bg-frame/60 hover:bg-frame/80 text-text rounded-lg transition"
                    >
                      <Download size={18} />
                      <span className="hidden sm:inline">{t('Xuất CSV', 'Export CSV')}</span>
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-frame/60 rounded-lg transition"
                    aria-label={t('Đóng', 'Close')}
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {selectedArtifacts.length === 0 ? (
                <div className="text-center py-12">
                  <ArrowLeftRight className="mx-auto mb-4 text-muted" size={48} />
                  <p className="text-muted text-lg">
                    {t(
                      'Chưa có hiện vật nào được chọn. Nhấn vào biểu tượng so sánh trên thẻ hiện vật.',
                      'No artifacts selected. Click the compare icon on artifact cards.'
                    )}
                  </p>
                </div>
              ) : selectedArtifacts.length === 1 ? (
                <div className="text-center py-12">
                  <p className="text-muted text-lg mb-4">
                    {t('Thêm ít nhất 1 hiện vật nữa để so sánh', 'Add at least 1 more artifact to compare')}
                  </p>
                  <button
                    onClick={onAddMore}
                    className="px-6 py-3 bg-copper-gold text-bg rounded-lg font-semibold hover:bg-copper-gold/80 transition"
                  >
                    <Plus className="inline mr-2" size={18} />
                    {t('Thêm hiện vật', 'Add Artifact')}
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-frame/60">
                        <th className="text-left p-4 font-serif font-bold text-copper-gold sticky left-0 bg-bg z-10">
                          {t('Thuộc tính', 'Attribute')}
                        </th>
                        {selectedArtifacts.map((artifact) => (
                          <th
                            key={artifact.id}
                            className="p-4 min-w-[250px] max-w-[300px] relative group"
                          >
                            <div className="relative">
                              {/* Remove button */}
                              <button
                                onClick={() => onRemoveArtifact(artifact.id)}
                                className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition opacity-0 group-hover:opacity-100 z-20"
                                aria-label={t('Xóa', 'Remove')}
                              >
                                <X size={14} />
                              </button>

                              {/* Image */}
                              <div className="relative w-full h-40 mb-3 rounded-lg overflow-hidden bg-frame/60">
                                <Image
                                  src={artifact.images.thumbnail}
                                  alt={artifact.titleVietnamese || artifact.title}
                                  fill
                                  className="object-cover"
                                />
                              </div>

                              {/* Name */}
                              <h3 className="font-serif font-bold text-text text-base line-clamp-2">
                                {artifact.titleVietnamese || artifact.title}
                              </h3>
                            </div>
                          </th>
                        ))}
                        {selectedArtifacts.length < 4 && (
                          <th className="p-4 min-w-[200px]">
                            <button
                              onClick={onAddMore}
                              className="w-full h-40 border-2 border-dashed border-frame/60 rounded-lg flex flex-col items-center justify-center gap-2 text-muted hover:border-copper-gold hover:text-copper-gold transition"
                            >
                              <Plus size={32} />
                              <span className="text-sm font-semibold">
                                {t('Thêm', 'Add')}
                              </span>
                            </button>
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonFields.map((field, index) => (
                        <tr
                          key={field.key}
                          className={`border-b border-frame/40 ${
                            index % 2 === 0 ? 'bg-frame/20' : ''
                          }`}
                        >
                          <td className="p-4 font-semibold text-muted sticky left-0 bg-bg z-10">
                            {language === 'vi' ? field.label.vi : field.label.en}
                          </td>
                          {selectedArtifacts.map((artifact) => (
                            <td key={artifact.id} className="p-4 text-text">
                              {field.key === 'period' && (
                                <span className="capitalize">{artifact.period.replace('-', ' ')}</span>
                              )}
                              {field.key === 'era' && artifact.era}
                              {field.key === 'year' && artifact.year}
                              {field.key === 'tags' && (
                                <div className="flex flex-wrap gap-1">
                                  {artifact.tags.slice(0, 3).map((tag, i) => (
                                    <span
                                      key={i}
                                      className="px-2 py-0.5 bg-frame/60 rounded text-xs"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                              {field.key === 'description' && (
                                <div className="max-h-24 overflow-y-auto text-sm">
                                  {artifact.description}
                                </div>
                              )}
                            </td>
                          ))}
                          {selectedArtifacts.length < 4 && <td className="p-4"></td>}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Footer Tips */}
            {selectedArtifacts.length >= 2 && (
              <div className="border-t border-frame/60 bg-fintech-blue/5 px-6 py-4">
                <p className="text-sm text-muted text-center">
                  💡 {t(
                    'Mẹo: Di chuột qua tiêu đề hiện vật để xem nút xóa. Bạn có thể so sánh tối đa 4 hiện vật cùng lúc.',
                    'Tip: Hover over artifact headers to see remove button. You can compare up to 4 artifacts at once.'
                  )}
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
