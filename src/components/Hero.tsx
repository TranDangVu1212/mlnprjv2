'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers with parallax */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-copper-gold/20 via-bg to-bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
        
        {/* Floating currency montage */}
        <div className="absolute inset-0 flex items-center justify-center">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 md:w-48 md:h-48 opacity-20"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 20}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotateZ: [0, 5, 0],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="w-full h-full rounded-full metallic-copper blur-2xl" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 text-copper-gold">
            {t('Dòng Tiền Qua Các Triều Đại', 'Currency Through Dynasties')}
          </h1>
          
          <p className="text-xl md:text-2xl text-silver-gray mb-12 max-w-3xl mx-auto">
            {t(
              'Triển lãm số kết hợp nghệ thuật và câu chuyện dữ liệu, du hành qua lịch sử tiền tệ Việt Nam',
              'A digital exhibition combining art and data storytelling, journeying through Vietnamese currency history'
            )}
          </p>

          <motion.button
            className="group relative px-8 py-4 bg-copper-gold text-bg font-semibold rounded-xl overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span className="relative z-10">
              {t('Bước vào phòng trưng bày', 'Enter the Gallery')}
            </span>
            <motion.div
              className="absolute inset-0 bg-fintech-blue"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-muted text-sm mb-2">
            {t('Cuộn để du hành thời gian', 'Scroll to travel time')}
          </p>
          <ChevronDown className="mx-auto text-copper-gold" size={32} />
        </motion.div>
      </div>
    </section>
  )
}
