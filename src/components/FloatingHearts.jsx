import { motion } from 'framer-motion'
import { Heart, Crown, Sparkles } from 'lucide-react'

const FLOATING_HEARTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: 22 + Math.random() * 30,
  left: `${2 + Math.random() * 96}%`,
  delay: Math.random() * 10,
  duration: 14 + Math.random() * 12,
  opacity: 0.28 + Math.random() * 0.32,
}))

const STATIC_ACCENTS = [
  { type: 'heart', top: '8%', left: '6%', size: 52, opacity: 0.18, delay: 0 },
  { type: 'heart', top: '15%', right: '8%', size: 44, opacity: 0.15, delay: 1.2 },
  { type: 'heart', bottom: '18%', left: '10%', size: 48, opacity: 0.16, delay: 0.6 },
  { type: 'heart', bottom: '12%', right: '6%', size: 56, opacity: 0.2, delay: 1.8 },
  { type: 'crown', top: '22%', left: '4%', size: 28, opacity: 0.12, delay: 0.4 },
  { type: 'crown', bottom: '28%', right: '5%', size: 24, opacity: 0.1, delay: 1 },
  { type: 'sparkle', top: '40%', left: '3%', size: 20, opacity: 0.2, delay: 0.8 },
  { type: 'sparkle', top: '55%', right: '4%', size: 18, opacity: 0.18, delay: 1.4 },
]

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {STATIC_ACCENTS.map((accent, i) => (
        <motion.div
          key={`static-${i}`}
          className="absolute text-pink-main"
          style={{
            top: accent.top,
            left: accent.left,
            right: accent.right,
            bottom: accent.bottom,
            opacity: accent.opacity,
          }}
          animate={{
            y: [0, -8, 0],
            rotate: accent.type === 'crown' ? [0, 5, -5, 0] : [0, 8, -6, 0],
            scale: [1, 1.06, 1],
          }}
          transition={{
            duration: 5 + i * 0.5,
            delay: accent.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {accent.type === 'heart' && (
            <Heart size={accent.size} fill="currentColor" strokeWidth={0} />
          )}
          {accent.type === 'crown' && (
            <Crown size={accent.size} strokeWidth={1.5} />
          )}
          {accent.type === 'sparkle' && (
            <Sparkles size={accent.size} strokeWidth={1.5} />
          )}
        </motion.div>
      ))}

      {FLOATING_HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-main"
          style={{
            left: heart.left,
            bottom: '-8%',
            opacity: heart.opacity,
          }}
          initial={{ y: 0, rotate: 0, scale: 0.85 }}
          animate={{
            y: '-115vh',
            rotate: [0, 12, -8, 15, 0],
            scale: [0.85, 1.05, 0.95, 1.08, 0.85],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Heart size={heart.size} fill="currentColor" strokeWidth={0} />
        </motion.div>
      ))}

      <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-white/25 blur-3xl" />
      <div className="absolute top-1/4 -right-24 h-96 w-96 rounded-full bg-pink-secondary/45 blur-3xl" />
      <div className="absolute -bottom-20 left-1/3 h-80 w-80 rounded-full bg-pink-main/30 blur-3xl" />
      <div className="absolute top-1/2 left-1/4 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
      <div className="absolute top-2/3 right-1/3 h-64 w-64 rounded-full bg-pink-glow/25 blur-3xl" />
    </div>
  )
}
