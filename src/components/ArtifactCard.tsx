'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Artifact } from '@/types'
import { useLanguage } from '@/contexts/LanguageContext'
import { getEraColor } from '@/lib/utils'
import { Calendar, Maximize2 } from 'lucide-react'
import ArtifactDrawer from './ArtifactDrawer'

interface ArtifactCardProps {
  artifact: Artifact
}

export default function ArtifactCard({ artifact }: ArtifactCardProps) {
  const { language } = useLanguage()
  const [isFlipped, setIsFlipped] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const eraColor = getEraColor(artifact.era)

  return (
    <>
      <motion.div
        className="relative group cursor-pointer"
        onClick={() => setIsDrawerOpen(true)}
        whileHover={{ scale: 1.02 }}
        onHoverStart={() => setIsFlipped(true)}
        onHoverEnd={() => setIsFlipped(false)}
      >
        <div className="glass-panel p-6 h-full">
          {/* Image container */}
          <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-frame/40">
            <Image
              src={artifact.images.thumbnail}
              alt={artifact.titleVietnamese || artifact.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            
            {/* Overlay on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent flex items-end p-4"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <button className="flex items-center gap-2 text-sm text-copper-gold">
                <Maximize2 size={16} />
                <span>Chi tiết</span>
              </button>
            </motion.div>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Calendar size={14} />
              <span>{artifact.year}</span>
              <span>•</span>
              <span className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{ 
                      backgroundColor: `${eraColor}20`,
                      color: eraColor
                    }}>
                {artifact.era}
              </span>
            </div>

            <h3 className="text-xl font-serif font-semibold line-clamp-2"
                style={{ color: eraColor }}>
              {language === 'vi' ? artifact.titleVietnamese : artifact.title}
            </h3>

            <p className="text-sm text-muted line-clamp-3">
              {artifact.description}
            </p>
          </div>

          {/* Flip indicator */}
          <motion.div
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-copper-gold/20 flex items-center justify-center"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-4 h-4 rounded-full border-2 border-copper-gold" />
          </motion.div>
        </div>
      </motion.div>

      {/* Artifact Drawer */}
      <ArtifactDrawer
        artifact={artifact}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </>
  )
}
