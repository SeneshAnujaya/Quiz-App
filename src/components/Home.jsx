import { motion } from 'framer-motion'
import {
  Crown,
  Heart,
  Sparkles,
  Shuffle,
  Play,
  Trophy,
  BookOpen,
  Upload,
  FileJson,
  BarChart3,
} from 'lucide-react'

const CORNER_HEARTS = [
  { top: '1rem', left: '1rem', size: 14, delay: 0 },
  { top: '1rem', right: '1rem', size: 12, delay: 0.3 },
  { bottom: '1rem', left: '1.25rem', size: 12, delay: 0.6 },
  { bottom: '1rem', right: '1rem', size: 14, delay: 0.9 },
]

export default function Home({
  quizTitle,
  questionCount,
  bestScore,
  completedCount,
  sessionCount,
  onStart,
  onShuffle,
  onUpload,
  onFormat,
  onHistory,
}) {
  return (
    <motion.div
      className="flex w-full max-w-4xl flex-col items-center px-4 sm:px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        className="glass-card-strong relative w-full overflow-hidden rounded-[2rem] p-8 sm:p-10 md:p-14 text-center"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* subtle corner hearts */}
        {CORNER_HEARTS.map((h, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-main/50"
            style={{ top: h.top, left: h.left, right: h.right, bottom: h.bottom }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2.5, delay: h.delay, repeat: Infinity }}
          >
            <Heart size={h.size} fill="currentColor" strokeWidth={0} />
          </motion.div>
        ))}

        {/* soft top shimmer line */}
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

        <div className="relative mx-auto mb-6">
          <motion.div
            className="absolute -inset-3 rounded-full bg-pink-main/10 blur-md"
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="relative flex h-24 w-24 mx-auto items-center justify-center rounded-full bg-gradient-to-br from-pink-main to-pink-secondary shadow-xl shadow-pink-main/35"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Crown size={42} className="text-white" strokeWidth={1.5} />
          </motion.div>
          <motion.div
            className="absolute -top-1 -right-2 text-pink-main/70"
            animate={{ rotate: [0, 15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <Sparkles size={18} />
          </motion.div>
          <motion.div
            className="absolute -bottom-1 -left-2 text-pink-main/60"
            animate={{ rotate: [0, -10, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          >
            <Heart size={16} fill="currentColor" />
          </motion.div>
        </div>

        <div className="mb-2 flex items-center justify-center gap-2">
          <Heart size={16} fill="#ff7eb6" className="text-pink-main" />
          <span className="text-sm font-semibold uppercase tracking-widest text-muted">
            Made with love
          </span>
          <Heart size={16} fill="#ff7eb6" className="text-pink-main" />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-[3.4rem] font-bold text-gradient mb-3 leading-tight">
          Yuthmi&apos;s Quiz Palace 💖
        </h1>

        <div className="mx-auto mb-5 flex items-center justify-center gap-2">
          <div className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-pink-main/40" />
          <Crown size={14} className="text-pink-main/60" />
          <Heart size={12} fill="#ff7eb6" className="text-pink-main/70" />
          <Crown size={14} className="text-pink-main/60" />
          <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-pink-main/40" />
        </div>

        <p className="text-xl sm:text-2xl text-body mb-1.5 font-medium">
          Welcome Princess 👑
        </p>
        <p className="text-base sm:text-lg text-muted mb-8">
          Ready to challenge yourself today?
        </p>

        {quizTitle && (
          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/35 border border-white/40 px-5 py-2.5 mb-8 text-body">
            <BookOpen size={18} className="text-pink-main" />
            <span className="font-medium">{quizTitle}</span>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <StatCard icon={<Sparkles size={20} />} label="Questions" value={questionCount} />
          <StatCard icon={<Trophy size={20} />} label="Best Score" value={bestScore !== null ? `${bestScore}%` : '—'} />
          <StatCard icon={<Heart size={20} fill="currentColor" />} label="Completed" value={completedCount} />
          <StatCard icon={<BarChart3 size={20} />} label="Sessions" value={sessionCount} />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5 max-w-lg mx-auto sm:max-w-none">
          <motion.button
            type="button"
            onClick={onStart}
            className="btn-primary flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl px-10 py-4 text-lg"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Play size={22} fill="currentColor" />
            Start Quiz
          </motion.button>

          <motion.button
            type="button"
            onClick={onShuffle}
            className="btn-secondary flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl px-10 py-4 text-lg"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Shuffle size={20} />
            Shuffle
          </motion.button>
        </div>

        <div className="flex flex-wrap gap-2 justify-center pt-1 border-t border-white/30">
          <NavChip icon={<Upload size={15} />} label="Upload Quiz" onClick={onUpload} />
          <NavChip icon={<FileJson size={15} />} label="JSON Format" onClick={onFormat} />
          <NavChip icon={<BarChart3 size={15} />} label="My Progress" onClick={onHistory} />
        </div>
      </motion.div>

      <motion.p
        className="mt-6 text-center text-sm text-subtle flex items-center justify-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Heart size={13} fill="currentColor" className="text-pink-main/80" />
        You&apos;ve got this, Princess!
        <Crown size={13} className="text-pink-main/70" />
        <Heart size={13} fill="currentColor" className="text-pink-main/80" />
      </motion.p>
    </motion.div>
  )
}

function StatCard({ icon, label, value }) {
  return (
    <div className="glass-card rounded-2xl p-4 sm:p-5 text-center">
      <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-pink-main/15 text-pink-main">
        {icon}
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-body">{value}</p>
      <p className="text-xs font-medium uppercase tracking-wide text-muted mt-0.5">
        {label}
      </p>
    </div>
  )
}

function NavChip({ icon, label, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-xl bg-white/35 border border-white/50 px-4 py-2.5 text-sm font-semibold text-body hover:bg-white/50 transition-colors"
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.98 }}
    >
      {icon}
      {label}
    </motion.button>
  )
}
