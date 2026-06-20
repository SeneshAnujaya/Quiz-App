import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import ProgressBar from './ProgressBar'

const CORRECT_MESSAGES = [
  'Amazing Princess! 👑💖',
  'Perfect answer! 🌸',
  "You're doing wonderful! 💕",
  'Brilliant, Princess! ✨',
  'Absolutely stunning! 👑',
]

const shakeVariants = {
  shake: {
    x: [0, -12, 12, -8, 8, -4, 4, 0],
    transition: { duration: 0.5 },
  },
}

function HeartBurst() {
  const hearts = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    angle: (i / 8) * 360,
    distance: 40 + Math.random() * 30,
  }))

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-pink-main"
          initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
          animate={{
            scale: [0, 1.2, 0],
            opacity: [1, 1, 0],
            x: Math.cos((h.angle * Math.PI) / 180) * h.distance,
            y: Math.sin((h.angle * Math.PI) / 180) * h.distance,
          }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <Heart size={16 + Math.random() * 8} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  )
}

export default function Quiz({
  questions,
  onComplete,
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [answers, setAnswers] = useState([])
  const [showBurst, setShowBurst] = useState(false)

  const currentQuestion = questions[currentIndex]
  const total = questions.length
  const isLastQuestion = currentIndex === total - 1

  const handleSelect = useCallback(
    (optionIndex) => {
      if (isAnswered) return

      const correct = optionIndex === currentQuestion.correctAnswer
      setSelectedOption(optionIndex)
      setIsAnswered(true)
      setIsCorrect(correct)

      if (correct) {
        setScore((s) => s + 1)
        setFeedbackMessage(
          CORRECT_MESSAGES[Math.floor(Math.random() * CORRECT_MESSAGES.length)]
        )
        setShowBurst(true)
        setTimeout(() => setShowBurst(false), 800)
      }

      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          question: currentQuestion.question,
          options: currentQuestion.options,
          selectedAnswer: optionIndex,
          correctAnswer: currentQuestion.correctAnswer,
          explanation: currentQuestion.explanation,
          isCorrect: correct,
        },
      ])
    },
    [isAnswered, currentQuestion]
  )

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete({ score, total, answers })
      return
    }

    setCurrentIndex((i) => i + 1)
    setSelectedOption(null)
    setIsAnswered(false)
    setIsCorrect(false)
    setFeedbackMessage('')
  }

  const getOptionStyle = (index) => {
    if (!isAnswered) {
      return 'bg-white/35 hover:bg-white/55 border-white/50 hover:border-pink-main/40 hover:shadow-md hover:shadow-pink-main/10'
    }
    if (index === currentQuestion.correctAnswer) {
      return 'bg-emerald-400/25 border-emerald-400/60 text-emerald-800'
    }
    if (index === selectedOption && !isCorrect) {
      return 'bg-red-400/20 border-red-400/50 text-red-800'
    }
    return 'bg-white/20 border-white/30 opacity-60'
  }

  return (
    <motion.div
      className="flex w-full max-w-2xl flex-col px-4"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass-card rounded-2xl p-4 sm:p-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-body font-medium">
            <Sparkles size={18} className="text-pink-main" />
            <span>
              Question{' '}
              <span className="font-bold text-pink-deep">{currentIndex + 1}</span>
              {' / '}
              {total}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/40 px-4 py-2 font-semibold text-body">
            <Heart size={16} fill="#ff7eb6" className="text-pink-main" />
            Score: {score}
          </div>
        </div>
        <ProgressBar current={currentIndex + 1} total={total} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          className="relative"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -24, scale: 0.97 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.div
            className="glass-card-strong rounded-3xl p-6 sm:p-8 mb-4"
            variants={shakeVariants}
            animate={isAnswered && !isCorrect ? 'shake' : ''}
          >
            {showBurst && <HeartBurst />}

            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-main/15 text-pink-main font-bold">
                {currentIndex + 1}
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-body leading-snug pt-1.5">
                {currentQuestion.question}
              </h2>
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={index}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelect(index)}
                  className={`w-full flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${getOptionStyle(index)}`}
                  whileHover={!isAnswered ? { scale: 1.01, x: 4 } : {}}
                  whileTap={!isAnswered ? { scale: 0.99 } : {}}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/50 text-sm font-bold text-body">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1 font-medium text-body">{option}</span>
                  {isAnswered && index === currentQuestion.correctAnswer && (
                    <CheckCircle2 size={22} className="text-emerald-500 shrink-0" />
                  )}
                  {isAnswered &&
                    index === selectedOption &&
                    !isCorrect && (
                      <XCircle size={22} className="text-red-400 shrink-0" />
                    )}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 16, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                {isCorrect ? (
                  <motion.div
                    className="glass-card rounded-2xl p-5 mb-4 border-emerald-300/40 bg-emerald-50/30"
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <p className="flex items-center gap-2 text-lg font-semibold text-emerald-700">
                      <CheckCircle2 size={22} />
                      {feedbackMessage}
                    </p>
                  </motion.div>
                ) : (
                  <div className="glass-card rounded-2xl p-5 mb-4 border-red-200/40 bg-red-50/20">
                    <p className="flex items-center gap-2 text-base font-semibold text-red-600 mb-3">
                      <XCircle size={20} />
                      Not quite, Princess — but keep going! 💖
                    </p>
                    <p className="text-sm text-muted mb-2">
                      <span className="font-semibold text-body">Correct answer:</span>{' '}
                      {currentQuestion.options[currentQuestion.correctAnswer]}
                    </p>
                    <p className="text-sm text-muted leading-relaxed">
                      <span className="font-semibold text-body">Explanation:</span>{' '}
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                <motion.button
                  type="button"
                  onClick={handleNext}
                  className="btn-primary w-full flex items-center justify-center gap-2 rounded-2xl py-4 text-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLastQuestion ? 'See Results' : 'Next Question'}
                  <ArrowRight size={20} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
