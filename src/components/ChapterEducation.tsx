'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ArrowRight } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import Quiz from './Quiz'
import EducationalContent from './EducationalContent'
import { getEducationalBlocks } from '@/lib/educationalData'

interface ChapterEducationProps {
  chapterId: string
  sampleArtifactId?: string
}

export default function ChapterEducation({ chapterId, sampleArtifactId }: ChapterEducationProps) {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'quiz' | 'learn'>('learn')

  const educationalBlocks = sampleArtifactId ? getEducationalBlocks(sampleArtifactId) : []

  return (
    <div className="my-12">
      {/* Tab Selector */}
      <div className="flex gap-4 mb-6 border-b border-frame/60">
        <button
          onClick={() => setActiveTab('learn')}
          className={`pb-3 px-4 font-semibold transition relative ${
            activeTab === 'learn'
              ? 'text-copper-gold'
              : 'text-muted hover:text-text'
          }`}
        >
          <BookOpen className="inline mr-2" size={18} />
          {t('Học thêm', 'Learn More')}
          {activeTab === 'learn' && (
            <motion.div
              layoutId="activeTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-copper-gold"
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`pb-3 px-4 font-semibold transition relative ${
            activeTab === 'quiz'
              ? 'text-fintech-blue'
              : 'text-muted hover:text-text'
          }`}
        >
          <ArrowRight className="inline mr-2" size={18} />
          {t('Kiểm tra', 'Quiz')}
          {activeTab === 'quiz' && (
            <motion.div
              layoutId="activeTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-fintech-blue"
            />
          )}
        </button>
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'learn' && educationalBlocks.length > 0 && (
          <EducationalContent blocks={educationalBlocks} />
        )}
        
        {activeTab === 'learn' && educationalBlocks.length === 0 && (
          <div className="glass-panel p-8 text-center">
            <p className="text-muted">
              {t(
                'Nội dung giáo dục đang được cập nhật...',
                'Educational content is being updated...'
              )}
            </p>
          </div>
        )}

        {activeTab === 'quiz' && <Quiz chapterId={chapterId} />}
      </motion.div>
    </div>
  )
}
