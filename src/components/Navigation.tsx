'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { Languages, Accessibility, Menu, X } from 'lucide-react'
import { useAccessibility } from '@/contexts/AccessibilityContext'

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage()
  const { reduceMotion, setReduceMotion, highContrast, setHighContrast } = useAccessibility()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isA11yOpen, setIsA11yOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="text-xl font-serif font-bold text-copper-gold"
          whileHover={{ scale: 1.05 }}
        >
          {t('Dòng Tiền', 'Currency Flow')}
        </motion.div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#timeline" className="text-text hover:text-copper-gold transition">
            {t('Dòng thời gian', 'Timeline')}
          </a>
          <a href="#data-lens" className="text-text hover:text-copper-gold transition">
            {t('Ống kính dữ liệu', 'Data Lens')}
          </a>
          <a href="#compare" className="text-text hover:text-copper-gold transition">
            {t('So sánh', 'Compare')}
          </a>
          <a href="#sources" className="text-text hover:text-copper-gold transition">
            {t('Tài liệu', 'Sources')}
          </a>

          {/* Language toggle */}
          <button
            onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-frame/60 hover:bg-frame transition"
            aria-label={t('Chuyển ngôn ngữ', 'Switch language')}
          >
            <Languages size={20} />
            <span className="text-sm font-medium">{language.toUpperCase()}</span>
          </button>

          {/* Accessibility menu */}
          <div className="relative">
            <button
              onClick={() => setIsA11yOpen(!isA11yOpen)}
              className="p-2 rounded-lg bg-frame/60 hover:bg-frame transition"
              aria-label={t('Cài đặt truy cập', 'Accessibility settings')}
            >
              <Accessibility size={20} />
            </button>

            <AnimatePresence>
              {isA11yOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-64 glass-panel p-4"
                >
                  <h3 className="font-semibold mb-3 text-sm">
                    {t('Cài đặt truy cập', 'Accessibility')}
                  </h3>
                  
                  <label className="flex items-center justify-between mb-2">
                    <span className="text-sm">{t('Giảm chuyển động', 'Reduce motion')}</span>
                    <input
                      type="checkbox"
                      checked={reduceMotion}
                      onChange={(e) => setReduceMotion(e.target.checked)}
                      className="w-4 h-4"
                    />
                  </label>
                  
                  <label className="flex items-center justify-between">
                    <span className="text-sm">{t('Tăng tương phản', 'High contrast')}</span>
                    <input
                      type="checkbox"
                      checked={highContrast}
                      onChange={(e) => setHighContrast(e.target.checked)}
                      className="w-4 h-4"
                    />
                  </label>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-frame/60"
          aria-label={t('Mở menu', 'Open menu')}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel mt-2 mx-4 rounded-xl overflow-hidden"
          >
            <div className="p-4 space-y-3">
              <a href="#timeline" className="block py-2 text-text hover:text-copper-gold">
                {t('Dòng thời gian', 'Timeline')}
              </a>
              <a href="#data-lens" className="block py-2 text-text hover:text-copper-gold">
                {t('Ống kính dữ liệu', 'Data Lens')}
              </a>
              <a href="#compare" className="block py-2 text-text hover:text-copper-gold">
                {t('So sánh', 'Compare')}
              </a>
              <a href="#sources" className="block py-2 text-text hover:text-copper-gold">
                {t('Tài liệu', 'Sources')}
              </a>
              
              <div className="border-t border-muted/20 pt-3">
                <button
                  onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}
                  className="w-full flex items-center justify-between py-2"
                >
                  <span>{t('Ngôn ngữ', 'Language')}</span>
                  <span className="font-medium">{language.toUpperCase()}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
