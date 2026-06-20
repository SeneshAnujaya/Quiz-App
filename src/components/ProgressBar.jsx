import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function ProgressBar({ current, total }) {
  const percentage = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm font-medium text-muted">
        <span className="flex items-center gap-1.5">
          <Heart size={14} fill="currentColor" className="text-pink-main" />
          Progress
        </span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-white/40 shadow-inner">
        <motion.div
          className="relative h-full rounded-full bg-gradient-to-r from-pink-main via-pink-glow to-pink-secondary"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </div>
    </div>
  )
}
