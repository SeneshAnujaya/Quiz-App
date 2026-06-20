import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Upload,
  FileJson,
  CheckCircle2,
  AlertCircle,
  Heart,
} from 'lucide-react'
import { validateQuiz } from '../utils/quizStorage'

export default function UploadQuiz({ onUpload, onBack, currentTitle, questionCount }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const processFile = (file) => {
    setError('')
    setSuccess('')

    if (!file) return

    if (!file.name.endsWith('.json') && file.type !== 'application/json') {
      setError('Please upload a .json file, Princess 👑')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result)
        const result = validateQuiz(parsed)

        if (!result.valid) {
          setError(result.error)
          return
        }

        onUpload(result.data)
        setSuccess(
          `Lovely! "${result.data.title}" loaded with ${result.data.questions.length} questions 💖`
        )
      } catch {
        setError('Could not read this file. Check your JSON format, Princess.')
      }
    }
    reader.onerror = () => setError('Failed to read the file. Please try again.')
    reader.readAsText(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    processFile(e.dataTransfer.files[0])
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
              <Upload size={22} className="text-pink-main" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                Upload Quiz
              </h2>
            </div>
            <p className="text-muted text-sm sm:text-base">
              Princess 👑 — upload your quiz as a JSON file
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

        {currentTitle && questionCount > 0 && (
          <div className="rounded-2xl bg-white/35 border border-white/50 px-4 py-3 mb-5 flex items-center gap-3">
            <FileJson size={20} className="text-pink-main shrink-0" />
            <div>
              <p className="text-sm font-semibold text-body">Current quiz loaded</p>
              <p className="text-muted text-sm">
                {currentTitle} · {questionCount} questions
              </p>
            </div>
          </div>
        )}

        <div
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 sm:p-12 text-center transition-all duration-300 ${
            dragging
              ? 'border-pink-main bg-pink-main/10 scale-[1.01]'
              : 'border-pink-main/40 bg-white/20 hover:bg-white/30 hover:border-pink-main/60'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => processFile(e.target.files[0])}
          />
          <motion.div
            animate={dragging ? { scale: 1.1 } : { scale: 1 }}
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-main/15 text-pink-main"
          >
            <FileJson size={32} />
          </motion.div>
          <p className="text-body font-semibold mb-1">
            Drop your JSON file here
          </p>
          <p className="text-muted text-sm">or click to browse</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-start gap-2 rounded-xl bg-red-50/50 border border-red-200/60 px-4 py-3 text-red-700 text-sm"
          >
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            {error}
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50/50 border border-emerald-200/60 px-4 py-3 text-emerald-800 text-sm"
          >
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
            {success}
          </motion.div>
        )}

        <p className="mt-5 text-center text-subtle text-sm flex items-center justify-center gap-1.5">
          <Heart size={13} fill="currentColor" />
          Need the format? Check the JSON Format Guide
          <Heart size={13} fill="currentColor" />
        </p>
      </div>
    </motion.div>
  )
}
