import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Copy, Check, FileJson, Heart } from 'lucide-react'
import { JSON_TEMPLATE } from '../utils/quizStorage'

const FORMATTED_JSON = JSON.stringify(JSON_TEMPLATE, null, 2)

const FIELD_GUIDE = [
  { field: 'title', desc: 'Name of your quiz (shown on the home screen)' },
  { field: 'questions', desc: 'Array of question objects' },
  { field: 'id', desc: 'Unique number for each question (optional — auto-assigned if missing)' },
  { field: 'question', desc: 'The question text' },
  { field: 'options', desc: 'Array of answer choices (minimum 2)' },
  { field: 'correctAnswer', desc: 'Index of the correct option (0 = first, 1 = second, etc.)' },
  { field: 'explanation', desc: 'Shown after a wrong answer to help you learn' },
]

export default function JsonFormatGuide({ onBack }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(FORMATTED_JSON)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // fallback: select text manually via textarea
      const ta = document.createElement('textarea')
      ta.value = FORMATTED_JSON
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <motion.div
      className="flex w-full max-w-2xl flex-col px-4 pb-8"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45 }}
    >
      <div className="glass-card-strong rounded-3xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <FileJson size={22} className="text-pink-main" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                JSON Format Guide
              </h2>
            </div>
            <p className="text-muted text-sm sm:text-base">
              Princess 👑 — copy this template and fill in your questions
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

        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-body">Template</h3>
            <motion.button
              type="button"
              onClick={handleCopy}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                copied
                  ? 'bg-emerald-100/80 text-emerald-700 border border-emerald-200'
                  : 'btn-primary'
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy JSON'}
            </motion.button>
          </div>

          <pre className="rounded-2xl bg-[#2d1a28]/90 text-pink-100 p-4 sm:p-5 text-xs sm:text-sm overflow-x-auto leading-relaxed border border-white/10 shadow-inner max-h-64 sm:max-h-80 overflow-y-auto">
            {FORMATTED_JSON}
          </pre>
        </div>

        <div className="rounded-2xl bg-white/30 border border-white/40 p-4 sm:p-5">
          <h3 className="font-semibold text-body mb-3 flex items-center gap-2">
            <Heart size={16} fill="#ff7eb6" className="text-pink-main" />
            Field Reference
          </h3>
          <ul className="space-y-2.5">
            {FIELD_GUIDE.map(({ field, desc }) => (
              <li key={field} className="text-sm flex gap-2">
                <code className="shrink-0 rounded-md bg-white/50 px-2 py-0.5 font-mono text-xs text-body font-semibold">
                  {field}
                </code>
                <span className="text-muted">{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 text-center text-subtle text-sm">
          Save your file as <code className="rounded bg-white/40 px-1.5 py-0.5 text-body text-xs">quiz.json</code> and upload it on the Upload page 💖
        </p>
      </div>
    </motion.div>
  )
}
