import { motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Heart,
  BookOpen,
} from 'lucide-react'

export default function ReviewAnswers({ answers, onBack }) {
  const correctCount = answers.filter((a) => a.isCorrect).length

  return (
    <motion.div
      className="flex w-full max-w-2xl flex-col px-4 pb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass-card rounded-2xl p-5 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen size={20} className="text-pink-main" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gradient">
              Answer Review
            </h2>
          </div>
          <p className="text-muted text-sm">
            Princess 👑 — {correctCount} of {answers.length} correct
          </p>
        </div>
        <motion.button
          type="button"
          onClick={onBack}
          className="btn-secondary flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm shrink-0"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowLeft size={18} />
          Back to Results
        </motion.button>
      </div>

      <div className="space-y-4">
        {answers.map((answer, index) => (
          <motion.div
            key={answer.questionId}
            className={`glass-card rounded-2xl p-5 sm:p-6 border-l-4 ${
              answer.isCorrect
                ? 'border-l-emerald-400'
                : 'border-l-red-400'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05, duration: 0.35 }}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-main/15 text-sm font-bold text-pink-main">
                  {index + 1}
                </span>
                <h3 className="font-semibold text-body leading-snug pt-0.5">
                  {answer.question}
                </h3>
              </div>
              {answer.isCorrect ? (
                <CheckCircle2 size={22} className="text-emerald-500 shrink-0 mt-1" />
              ) : (
                <XCircle size={22} className="text-red-400 shrink-0 mt-1" />
              )}
            </div>

            <div className="space-y-2.5 ml-11">
              <div
                className={`rounded-xl px-4 py-2.5 text-sm ${
                  answer.isCorrect
                    ? 'bg-emerald-50/40 text-emerald-800'
                    : 'bg-red-50/30 text-red-700'
                }`}
              >
                <span className="font-semibold">Your answer: </span>
                {answer.options[answer.selectedAnswer]}
              </div>

              {!answer.isCorrect && (
                <div className="rounded-xl bg-emerald-50/30 px-4 py-2.5 text-sm text-emerald-800">
                  <span className="font-semibold">Correct answer: </span>
                  {answer.options[answer.correctAnswer]}
                </div>
              )}

              <div className="rounded-xl bg-white/30 px-4 py-3 text-sm text-muted leading-relaxed">
                <span className="font-semibold flex items-center gap-1.5 mb-1">
                  <Heart size={14} fill="#ff7eb6" className="text-pink-main" />
                  Explanation
                </span>
                {answer.explanation}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
