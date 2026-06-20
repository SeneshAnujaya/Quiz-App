import { useState, useCallback, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Heart, Crown, BookOpen, Upload, FileJson, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import defaultQuizData from './data/quiz.json'
import FloatingHearts from './components/FloatingHearts'
import Home from './components/Home'
import Quiz from './components/Quiz'
import Results from './components/Results'
import ReviewAnswers from './components/ReviewAnswers'
import UploadQuiz from './components/UploadQuiz'
import JsonFormatGuide from './components/JsonFormatGuide'
import SessionHistory from './components/SessionHistory'
import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  shuffleArray,
} from './utils/quizStorage'

function resolveInitialQuiz() {
  const uploaded = loadFromStorage(STORAGE_KEYS.quizData, null)
  if (uploaded?.questions?.length > 0) return uploaded
  if (defaultQuizData?.questions?.length > 0) {
    return { title: defaultQuizData.title, questions: defaultQuizData.questions }
  }
  return { title: '', questions: [] }
}

export default function App() {
  const [screen, setScreen] = useState('home')
  const [quizMeta, setQuizMeta] = useState({ title: '', questions: [] })
  const [questions, setQuestions] = useState([])
  const [quizResult, setQuizResult] = useState(null)
  const [bestScore, setBestScore] = useState(null)
  const [completedCount, setCompletedCount] = useState(0)
  const [sessions, setSessions] = useState([])
  const [quizKey, setQuizKey] = useState(0)
  const [initialized, setInitialized] = useState(false)

  const hasQuiz = quizMeta.questions.length > 0

  useEffect(() => {
    const initial = resolveInitialQuiz()
    setQuizMeta(initial)
    setQuestions(initial.questions)
    setBestScore(loadFromStorage(STORAGE_KEYS.bestScore, null))
    setCompletedCount(loadFromStorage(STORAGE_KEYS.completedCount, 0))
    setSessions(loadFromStorage(STORAGE_KEYS.sessions, []))
    setInitialized(true)
  }, [])

  const handleUpload = useCallback((data) => {
    saveToStorage(STORAGE_KEYS.quizData, data)
    setQuizMeta(data)
    setQuestions(data.questions)
    setQuizKey((k) => k + 1)
    setScreen('home')
  }, [])

  const handleShuffle = useCallback(() => {
    if (!hasQuiz) return
    setQuestions(shuffleArray(quizMeta.questions))
  }, [hasQuiz, quizMeta.questions])

  const handleStart = useCallback(() => {
    setQuizKey((k) => k + 1)
    setScreen('quiz')
  }, [])

  const handleComplete = useCallback(
    (result) => {
      const percentage =
        result.total > 0 ? Math.round((result.score / result.total) * 100) : 0

      setQuizResult(result)

      const currentBest = loadFromStorage(STORAGE_KEYS.bestScore, null)
      if (currentBest === null || percentage > currentBest) {
        saveToStorage(STORAGE_KEYS.bestScore, percentage)
        setBestScore(percentage)
      }

      const newCount = loadFromStorage(STORAGE_KEYS.completedCount, 0) + 1
      saveToStorage(STORAGE_KEYS.completedCount, newCount)
      setCompletedCount(newCount)

      const session = {
        id: Date.now(),
        date: new Date().toISOString(),
        quizTitle: quizMeta.title || 'Quiz',
        score: result.score,
        total: result.total,
        percentage,
      }
      const updatedSessions = [session, ...loadFromStorage(STORAGE_KEYS.sessions, [])]
      saveToStorage(STORAGE_KEYS.sessions, updatedSessions)
      setSessions(updatedSessions)

      setScreen('results')
    },
    [quizMeta.title]
  )

  const handleRestart = useCallback(() => {
    setQuizKey((k) => k + 1)
    setQuizResult(null)
    setScreen('quiz')
  }, [])

  const handleHome = useCallback(() => {
    setQuizResult(null)
    setScreen('home')
  }, [])

  if (!initialized) return null

  return (
    <div className="relative min-h-dvh bg-gradient-main">
      <FloatingHearts />

      <div className="relative z-10 flex min-h-dvh flex-col">
        <header className="flex items-center justify-center gap-2.5 px-4 py-5 sm:py-6">
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}>
            <Heart size={17} fill="#ff7eb6" className="text-pink-main" />
          </motion.div>
          <Sparkles size={14} className="text-pink-main/60 hidden sm:block" />
          <span className="text-sm font-semibold tracking-wide text-muted uppercase">
            For Princess Yuthmi
          </span>
          <Crown size={17} className="text-pink-main" />
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}>
            <Heart size={17} fill="#ff7eb6" className="text-pink-main" />
          </motion.div>
        </header>

        <main className="flex flex-1 items-center justify-center py-6 sm:py-10">
          <AnimatePresence mode="wait">
            {screen === 'upload' ? (
              <UploadQuiz
                key="upload"
                onUpload={handleUpload}
                onBack={handleHome}
                currentTitle={quizMeta.title}
                questionCount={quizMeta.questions.length}
              />
            ) : screen === 'format' ? (
              <JsonFormatGuide key="format" onBack={handleHome} />
            ) : screen === 'history' ? (
              <SessionHistory
                key="history"
                sessions={sessions}
                bestScore={bestScore}
                onBack={handleHome}
              />
            ) : !hasQuiz && screen === 'home' ? (
              <EmptyState
                key="empty"
                onUpload={() => setScreen('upload')}
                onFormat={() => setScreen('format')}
              />
            ) : screen === 'home' ? (
              <Home
                key="home"
                quizTitle={quizMeta.title}
                questionCount={questions.length}
                bestScore={bestScore}
                completedCount={completedCount}
                sessionCount={sessions.length}
                onStart={handleStart}
                onShuffle={handleShuffle}
                onUpload={() => setScreen('upload')}
                onFormat={() => setScreen('format')}
                onHistory={() => setScreen('history')}
              />
            ) : screen === 'quiz' ? (
              <Quiz
                key={`quiz-${quizKey}`}
                questions={questions}
                onComplete={handleComplete}
              />
            ) : screen === 'results' && quizResult ? (
              <Results
                key="results"
                score={quizResult.score}
                total={quizResult.total}
                onReview={() => setScreen('review')}
                onRestart={handleRestart}
                onHome={handleHome}
                onHistory={() => setScreen('history')}
              />
            ) : screen === 'review' && quizResult ? (
              <ReviewAnswers
                key="review"
                answers={quizResult.answers}
                onBack={() => setScreen('results')}
              />
            ) : null}
          </AnimatePresence>
        </main>

        <footer className="py-4 text-center text-xs text-subtle">
          Made By Senesh Anujaya with 💖 for Yuthmi · Princess 👑
        </footer>
      </div>
    </div>
  )
}

function EmptyState({ onUpload, onFormat }) {
  return (
    <motion.div
      className="flex w-full max-w-md flex-col items-center px-4 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
    >
      <div className="glass-card-strong w-full rounded-3xl p-10 sm:p-12">
        <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-pink-secondary/50 to-pink-main/30">
          <div className="relative">
            <BookOpen size={48} className="text-pink-main" strokeWidth={1.5} />
            <Heart
              size={20}
              fill="#ff7eb6"
              className="absolute -top-2 -right-3 text-pink-main"
            />
          </div>
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-bold text-gradient mb-3">
          No quiz loaded yet Princess 👑
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          Upload a JSON quiz file or copy the format template to create your own!
        </p>

        <div className="flex flex-col gap-3">
          <motion.button
            type="button"
            onClick={onUpload}
            className="btn-primary flex items-center justify-center gap-2 rounded-2xl py-3.5"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Upload size={20} />
            Upload Quiz JSON
          </motion.button>
          <motion.button
            type="button"
            onClick={onFormat}
            className="btn-secondary flex items-center justify-center gap-2 rounded-2xl py-3.5"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <FileJson size={20} />
            View JSON Format
          </motion.button>
        </div>

        <div className="flex items-center justify-center gap-2 text-subtle mt-6">
          <Heart size={14} fill="currentColor" />
          <span className="text-sm">Waiting for your magic ✨</span>
          <Heart size={14} fill="currentColor" />
        </div>
      </div>
    </motion.div>
  )
}
