'use client'

import { Lightbulb, Palette, MessageCircle, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { EducationalBlock } from '@/types'

interface EducationalContentProps {
  blocks: EducationalBlock[]
  onRelatedClick?: (artifactId: string) => void
}

const iconMap = {
  'why-matters': Lightbulb,
  'design-analysis': Palette,
  'debates': MessageCircle,
  'comparison': ArrowRight,
}

const colorMap = {
  'why-matters': 'text-fintech-blue',
  'design-analysis': 'text-copper-gold',
  'debates': 'text-purple-400',
  'comparison': 'text-silver-gray',
}

const bgMap = {
  'why-matters': 'bg-fintech-blue/10 border-fintech-blue/20',
  'design-analysis': 'bg-copper-gold/10 border-copper-gold/20',
  'debates': 'bg-purple-400/10 border-purple-400/20',
  'comparison': 'bg-silver-gray/10 border-silver-gray/20',
}

export default function EducationalContent({
  blocks,
  onRelatedClick,
}: EducationalContentProps) {
  const { language } = useLanguage()

  if (!blocks || blocks.length === 0) {
    return null
  }

  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        const Icon = iconMap[block.type]
        const colorClass = colorMap[block.type]
        const bgClass = bgMap[block.type]

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`border rounded-lg p-5 ${bgClass}`}
          >
            <div className="flex items-start gap-3 mb-3">
              <Icon className={`${colorClass} flex-shrink-0 mt-1`} size={22} />
              <div className="flex-1">
                <h4 className={`font-serif font-bold text-lg mb-2 ${colorClass}`}>
                  {language === 'vi' ? block.title.vi : block.title.en}
                </h4>
                <div className="text-text/80 leading-relaxed whitespace-pre-line">
                  {language === 'vi' ? block.content.vi : block.content.en}
                </div>
              </div>
            </div>

            {/* Related Artifacts */}
            {block.relatedArtifacts && block.relatedArtifacts.length > 0 && (
              <div className="mt-4 pt-4 border-t border-frame/40">
                <p className="text-sm text-muted mb-2">
                  {language === 'vi' ? 'Hiện vật liên quan:' : 'Related artifacts:'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {block.relatedArtifacts.map((artifactId) => (
                    <button
                      key={artifactId}
                      onClick={() => onRelatedClick?.(artifactId)}
                      className="px-3 py-1.5 bg-frame/60 hover:bg-frame/80 rounded-lg text-sm transition"
                    >
                      {artifactId}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
