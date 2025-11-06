'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, HelpCircle, BookOpen } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { QuizQuestion } from '@/types'

interface QuizProps {
  chapterId: string
}

const quizData: { [key: string]: QuizQuestion[] } = {
  'feudal': [
    {
      id: 'feudal-q1',
      chapterId: 'feudal',
      question: {
        vi: 'Tiền Thái Bình Hưng Bảo được đúc vào năm nào?',
        en: 'When was Thai Binh Hung Bao minted?',
      },
      options: {
        vi: ['968', '970', '980', '1000'],
        en: ['968', '970', '980', '1000'],
      },
      correctAnswer: 1,
      explanation: {
        vi: 'Năm 970, vua Đinh Tiên Hoàng cho đúc tiền Thái Bình Hưng Bảo, là đồng tiền đầu tiên của Việt Nam độc lập.',
        en: 'In 970, King Dinh Tien Hoang minted Thai Binh Hung Bao, the first currency of independent Vietnam.',
      },
      learnMoreLink: '#feudal-001',
    },
    {
      id: 'feudal-q2',
      chapterId: 'feudal',
      question: {
        vi: 'Tiền giấy đầu tiên của Việt Nam là gì?',
        en: 'What was the first paper money in Vietnam?',
      },
      options: {
        vi: ['Thuận Thiên Đại Bảo', 'Thông Bảo Hội Sao', 'Cảnh Hưng Thông Bảo', 'Bảo Đại Thông Bảo'],
        en: ['Thuan Thien Dai Bao', 'Thong Bao Hoi Sao', 'Canh Hung Thong Bao', 'Bao Dai Thong Bao'],
      },
      correctAnswer: 1,
      explanation: {
        vi: 'Thông Bảo Hội Sao do Hồ Quý Ly ban hành năm 1396, là tiền giấy đầu tiên của Việt Nam.',
        en: 'Thong Bao Hoi Sao issued by Ho Quy Ly in 1396 was the first paper money in Vietnam.',
      },
      learnMoreLink: '#feudal-011',
    },
    {
      id: 'feudal-q3',
      chapterId: 'feudal',
      question: {
        vi: 'Hình dạng đặc trưng của tiền đồng phong kiến là gì?',
        en: 'What is the characteristic shape of feudal copper coins?',
      },
      options: {
        vi: ['Tròn lỗ vuông', 'Vuông lỗ tròn', 'Hình chữ nhật', 'Hình bầu dục'],
        en: ['Round with square hole', 'Square with round hole', 'Rectangular', 'Oval'],
      },
      correctAnswer: 0,
      explanation: {
        vi: 'Tiền đồng có hình tròn, lỗ vuông ở giữa, biểu trưng cho quan niệm "trời tròn đất vuông".',
        en: 'Coins were round with a square hole in the middle, symbolizing the concept of "round heaven, square earth".',
      },
    },
  ],
  'french-colonial': [
    {
      id: 'french-q1',
      chapterId: 'french-colonial',
      question: {
        vi: 'Đơn vị tiền tệ Piastre được sử dụng trong thời kỳ nào?',
        en: 'The Piastre currency was used during which period?',
      },
      options: {
        vi: ['Thời phong kiến', 'Thời Pháp thuộc', 'Sau cách mạng', 'Hiện đại'],
        en: ['Feudal period', 'French colonial', 'Post-revolution', 'Modern'],
      },
      correctAnswer: 1,
      explanation: {
        vi: 'Piastre Đông Dương được Pháp phát hành từ 1885-1954 tại Việt Nam, Lào, và Campuchia.',
        en: 'The Indochina Piastre was issued by France from 1885-1954 in Vietnam, Laos, and Cambodia.',
      },
    },
  ],
  'post-revolution': [
    {
      id: 'post-q1',
      chapterId: 'post-revolution',
      question: {
        vi: '"Giấy bạc Cụ Hồ" được phát hành vào năm nào?',
        en: 'When was "Uncle Ho\'s Currency" issued?',
      },
      options: {
        vi: ['1945', '1946', '1950', '1954'],
        en: ['1945', '1946', '1950', '1954'],
      },
      correctAnswer: 1,
      explanation: {
        vi: 'Ngày 31/1/1946, Giấy bạc Việt Nam Dân chủ Cộng hòa (Giấy bạc Cụ Hồ) được phát hành.',
        en: 'On January 31, 1946, the currency of the Democratic Republic of Vietnam (Uncle Ho\'s Currency) was issued.',
      },
    },
  ],
  'modern': [
    {
      id: 'modern-q1',
      chapterId: 'modern',
      question: {
        vi: 'Việt Nam bắt đầu sử dụng tiền polymer vào năm nào?',
        en: 'When did Vietnam start using polymer currency?',
      },
      options: {
        vi: ['1985', '1990', '2000', '2010'],
        en: ['1985', '1990', '2000', '2010'],
      },
      correctAnswer: 1,
      explanation: {
        vi: 'Việt Nam bắt đầu sử dụng tiền giấy cotton năm 1990, sau đó chuyển sang polymer cho các mệnh giá cao.',
        en: 'Vietnam started using cotton banknotes in 1990, then switched to polymer for higher denominations.',
      },
    },
  ],
}

export default function Quiz({ chapterId }: QuizProps) {
  const { t, language } = useLanguage()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const questions = quizData[chapterId] || []
  const currentQuestion = questions[currentQuestionIndex]

  if (!currentQuestion) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-muted">{t('Chưa có quiz cho chương này', 'No quiz available for this chapter')}</p>
      </div>
    )
  }

  const handleAnswerSelect = (index: number) => {
    if (showExplanation) return
    setSelectedAnswer(index)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return
    
    setShowExplanation(true)
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setIsComplete(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setIsComplete(false)
  }

  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <motion.div
        className="glass-panel p-8 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="mb-6">
          <div className="text-6xl mb-4">
            {percentage >= 80 ? '🏆' : percentage >= 60 ? '👍' : '📚'}
          </div>
          <h3 className="text-3xl font-serif font-bold mb-2 text-copper-gold">
            {t('Hoàn thành!', 'Complete!')}
          </h3>
          <p className="text-xl text-muted mb-4">
            {t('Điểm của bạn:', 'Your score:')} <span className="text-fintech-blue font-bold">{score}/{questions.length}</span> ({percentage}%)
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {percentage >= 80 && (
            <p className="text-text">{t('Xuất sắc! Bạn nắm vững kiến thức!', 'Excellent! You mastered the content!')}</p>
          )}
          {percentage >= 60 && percentage < 80 && (
            <p className="text-text">{t('Khá tốt! Cần ôn thêm một chút.', 'Good job! Review a bit more.')}</p>
          )}
          {percentage < 60 && (
            <p className="text-text">{t('Hãy đọc lại nội dung để hiểu rõ hơn nhé!', 'Review the content to learn more!')}</p>
          )}
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-copper-gold text-bg rounded-lg font-semibold hover:bg-copper-gold/80 transition"
          >
            {t('Làm lại', 'Retry')}
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-6 py-3 bg-frame/60 text-text rounded-lg font-semibold hover:bg-frame/80 transition"
          >
            {t('Quay lại', 'Back')}
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="glass-panel p-6">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-muted mb-2">
          <span>{t('Câu hỏi', 'Question')} {currentQuestionIndex + 1}/{questions.length}</span>
          <span>{t('Điểm:', 'Score:')} {score}</span>
        </div>
        <div className="w-full h-2 bg-frame/60 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-copper-gold"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="mb-6">
            <div className="flex items-start gap-3 mb-4">
              <HelpCircle className="text-fintech-blue flex-shrink-0 mt-1" size={24} />
              <h3 className="text-xl font-semibold text-text">
                {language === 'vi' ? currentQuestion.question.vi : currentQuestion.question.en}
              </h3>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {(language === 'vi' ? currentQuestion.options.vi : currentQuestion.options.en).map(
                (option, index) => {
                  const isSelected = selectedAnswer === index
                  const isCorrect = index === currentQuestion.correctAnswer
                  const showResult = showExplanation

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showExplanation}
                      className={`w-full p-4 rounded-lg text-left transition-all border-2 ${
                        !showResult
                          ? isSelected
                            ? 'border-fintech-blue bg-fintech-blue/10'
                            : 'border-frame/60 bg-frame/40 hover:border-muted/40'
                          : isCorrect
                          ? 'border-green-500 bg-green-500/10'
                          : isSelected
                          ? 'border-red-500 bg-red-500/10'
                          : 'border-frame/60 bg-frame/40 opacity-50'
                      } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-text">{option}</span>
                        {showResult && isCorrect && (
                          <Check className="text-green-500" size={20} />
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <X className="text-red-500" size={20} />
                        )}
                      </div>
                    </button>
                  )
                }
              )}
            </div>
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-4 bg-fintech-blue/10 border border-fintech-blue/20 rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <BookOpen className="text-fintech-blue flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold mb-2 text-fintech-blue">
                      {t('Giải thích:', 'Explanation:')}
                    </h4>
                    <p className="text-text/80">
                      {language === 'vi'
                        ? currentQuestion.explanation.vi
                        : currentQuestion.explanation.en}
                    </p>
                    {currentQuestion.learnMoreLink && (
                      <a
                        href={currentQuestion.learnMoreLink}
                        className="inline-block mt-3 text-fintech-blue hover:underline text-sm"
                      >
                        {t('Tìm hiểu thêm →', 'Learn more →')}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex gap-3">
            {!showExplanation ? (
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="flex-1 px-6 py-3 bg-copper-gold text-bg rounded-lg font-semibold hover:bg-copper-gold/80 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t('Xác nhận', 'Submit')}
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex-1 px-6 py-3 bg-fintech-blue text-white rounded-lg font-semibold hover:bg-fintech-blue/80 transition"
              >
                {currentQuestionIndex < questions.length - 1
                  ? t('Câu tiếp theo →', 'Next →')
                  : t('Hoàn thành', 'Finish')}
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
