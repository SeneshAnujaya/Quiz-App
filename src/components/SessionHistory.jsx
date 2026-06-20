import { motion } from 'framer-motion'
import {
  ArrowLeft,
  TrendingUp,
  Trophy,
  Calendar,
  Heart,
  BarChart3,
  Target,
} from 'lucide-react'
import { formatSessionDate } from '../utils/quizStorage'

function getScoreColor(percentage) {
  if (percentage >= 90) return 'from-emerald-400 to-emerald-500'
  if (percentage >= 70) return 'from-pink-main to-pink-glow'
  if (percentage >= 50) return 'from-amber-400 to-amber-500'
  return 'from-red-400 to-red-500'
}

function getScoreLabel(percentage) {
  if (percentage >= 90) return 'Brilliant! 🌸'
  if (percentage >= 70) return 'Wonderful 👑'
  if (percentage >= 50) return 'Growing 🌷'
  return 'Keep going 💖'
}

export default function SessionHistory({ sessions, bestScore, onBack }) {
  const sorted = [...sessions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  const avgScore =
    sessions.length > 0
      ? Math.round(
          sessions.reduce((sum, s) => sum + s.percentage, 0) / sessions.length
        )
      : 0

  const recentAvg =
    sorted.slice(0, 5).length > 0
      ? Math.round(
          sorted.slice(0, 5).reduce((sum, s) => sum + s.percentage, 0) /
            Math.min(5, sorted.length)
        )
      : 0

  const improvement = recentAvg - avgScore

  return (
    <motion.div
      className="flex w-full max-w-2xl flex-col px-4 pb-8"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45 }}
    >
      <div className="glass-card-strong rounded-3xl p-6 sm:p-8 mb-5">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 size={22} className="text-pink-main" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                Your Progress
              </h2>
            </div>
            <p className="text-muted text-sm sm:text-base">
              Princess 👑 — every session brings you closer to brilliance
            </p>
          </div>
          <motion.button
            type="button"
            onClick={onBack}
            className="btn-secondary flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm shrink-0"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft size={16} />
            Back
          </motion.button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <OverviewStat icon={<Target size={18} />} label="Sessions" value={sessions.length} />
          <OverviewStat icon={<Trophy size={18} />} label="Best" value={bestScore !== null ? `${bestScore}%` : '—'} />
          <OverviewStat icon={<TrendingUp size={18} />} label="Average" value={`${avgScore}%`} />
          <OverviewStat
            icon={<Heart size={18} fill="currentColor" />}
            label="Recent 5"
            value={`${recentAvg}%`}
          />
        </div>

        {sessions.length >= 2 && (
          <div className="rounded-2xl bg-white/30 border border-white/40 p-4 mb-2">
            <p className="text-sm font-semibold text-body mb-3 flex items-center gap-2">
              <TrendingUp size={16} className="text-pink-main" />
              Progress Trend
            </p>
            <div className="flex items-end gap-1.5 h-24">
              {[...sorted].reverse().slice(-10).map((session, i) => (
                <motion.div
                  key={session.id}
                  className="flex-1 flex flex-col items-center gap-1"
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="w-full flex items-end justify-center h-20">
                    <motion.div
                      className={`w-full max-w-[28px] rounded-t-lg bg-gradient-to-t ${getScoreColor(session.percentage)}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${session.percentage}%` }}
                      transition={{ duration: 0.5, delay: i * 0.06 }}
                      title={`${session.percentage}%`}
                    />
                  </div>
                  <span className="text-[10px] text-subtle font-medium">{session.percentage}%</span>
                </motion.div>
              ))}
            </div>
            {improvement !== 0 && (
              <p className="text-muted text-xs mt-3 text-center">
                {improvement > 0
                  ? `Recent sessions are ${improvement}% above your average — amazing! 🌸`
                  : `Keep practicing Princess — you're building momentum 💖`}
              </p>
            )}
          </div>
        )}
      </div>

      {sorted.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center">
          <Calendar size={40} className="mx-auto mb-4 text-pink-main/70" />
          <p className="text-body font-semibold mb-2">No sessions yet, Princess 👑</p>
          <p className="text-muted text-sm">Complete a quiz and your marks will appear here!</p>
        </div>
      ) : (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-body px-1 flex items-center gap-2">
            <Calendar size={16} className="text-pink-main" />
            Session History
          </h3>
          {sorted.map((session, index) => (
            <motion.div
              key={session.id}
              className="glass-card rounded-2xl p-4 sm:p-5"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div>
                  <p className="font-semibold text-body text-sm sm:text-base">
                    {session.quizTitle}
                  </p>
                  <p className="text-subtle text-xs sm:text-sm mt-0.5">
                    {formatSessionDate(session.date)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-body">
                    {session.score}/{session.total}
                  </span>
                  <span
                    className={`rounded-xl px-3 py-1 text-sm font-bold text-white bg-gradient-to-r ${getScoreColor(session.percentage)}`}
                  >
                    {session.percentage}%
                  </span>
                </div>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/40">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${getScoreColor(session.percentage)}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${session.percentage}%` }}
                  transition={{ duration: 0.6, delay: index * 0.04 }}
                />
              </div>

              <p className="text-subtle text-xs mt-2">{getScoreLabel(session.percentage)}</p>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

function OverviewStat({ icon, label, value }) {
  return (
    <div className="glass-card rounded-xl p-3 text-center">
      <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-pink-main/15 text-pink-main">
        {icon}
      </div>
      <p className="text-lg font-bold text-body">{value}</p>
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted">{label}</p>
    </div>
  )
}
