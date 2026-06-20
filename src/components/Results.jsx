import { useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  Crown,
  Heart,
  Trophy,
  Target,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ClipboardList,
  Sparkles,
  BarChart3,
} from 'lucide-react'

function getResultMessage(percentage) {
  if (percentage >= 90) return 'Absolutely brilliant Princess! 🌸💖'
  if (percentage >= 70) return 'Wonderful work Princess 👑💕'
  if (percentage >= 50) return "You're improving every day 🌷"
  return "Keep trying Princess 💖 You've got this!"
}

function fireConfetti() {
  const colors = ['#ff7eb6', '#ffc2d1', '#ffffff', '#e85a96', '#ffb3d9']
  const end = Date.now() + 3000

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors,
    })
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors,
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()

  setTimeout(() => {
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.6 },
      colors,
    })
  }, 300)
}

export default function Results({
  score,
  total,
  onReview,
  onRestart,
  onHome,
  onHistory,
}) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0
  const wrong = total - score
  const message = getResultMessage(percentage)

  useEffect(() => {
    if (percentage >= 90) {
      fireConfetti()
    }
  }, [percentage])

  return (
    <motion.div
      className="flex w-full max-w-2xl flex-col items-center px-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        className="glass-card-strong w-full rounded-3xl p-8 sm:p-10 text-center"
        initial={{ y: 30 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        <motion.div
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-pink-main to-pink-secondary shadow-xl shadow-pink-main/30"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
        >
          <Trophy size={44} className="text-white" strokeWidth={1.5} />
        </motion.div>

        <div className="flex items-center justify-center gap-2 mb-2">
          <Crown size={22} className="text-pink-main" />
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gradient">
            Princess Yuthmi 👑💖
          </h2>
          <Heart size={22} fill="#ff7eb6" className="text-pink-main" />
        </div>

        <p className="text-muted mb-8 font-medium">Your Score</p>

        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.p
            className="font-display text-5xl sm:text-6xl font-bold text-pink-deep mb-2"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.6 }}
          >
            {score} / {total}
          </motion.p>
          <motion.p
            className="text-4xl font-bold text-gradient"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {percentage}%
          </motion.p>
        </motion.div>

        <motion.p
          className="text-lg sm:text-xl font-semibold text-body mb-8 flex items-center justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <Sparkles size={20} className="text-pink-main" />
          {message}
          <Sparkles size={20} className="text-pink-main" />
        </motion.p>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <StatBox
            icon={<Target size={20} />}
            label="Accuracy"
            value={`${percentage}%`}
            delay={1.2}
          />
          <StatBox
            icon={<CheckCircle2 size={20} />}
            label="Correct"
            value={score}
            delay={1.3}
            color="text-emerald-600"
          />
          <StatBox
            icon={<XCircle size={20} />}
            label="Wrong"
            value={wrong}
            delay={1.4}
            color="text-red-400"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap">
          <motion.button
            type="button"
            onClick={onReview}
            className="btn-primary flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <ClipboardList size={20} />
            Review Answers
          </motion.button>

          <motion.button
            type="button"
            onClick={onHistory}
            className="btn-secondary flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <BarChart3 size={20} />
            View Progress
          </motion.button>

          <motion.button
            type="button"
            onClick={onRestart}
            className="btn-secondary flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <RotateCcw size={20} />
            Restart Quiz
          </motion.button>
        </div>

        <motion.button
          type="button"
          onClick={onHome}
          className="mt-4 text-sm font-medium text-subtle hover:text-body transition-colors"
          whileHover={{ scale: 1.02 }}
        >
          ← Back to Home
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

function StatBox({ icon, label, value, delay, color = 'text-body' }) {
  return (
    <motion.div
      className="glass-card rounded-2xl p-4"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <div className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-white/40 ${color}`}>
        {icon}
      </div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </p>
    </motion.div>
  )
}
