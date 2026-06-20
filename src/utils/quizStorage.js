export const STORAGE_KEYS = {
  bestScore: 'yuthmi-quiz-best-score',
  completedCount: 'yuthmi-quiz-completed-count',
  quizData: 'yuthmi-quiz-uploaded',
  sessions: 'yuthmi-quiz-sessions',
}

export const JSON_TEMPLATE = {
  title: 'Sample Quiz',
  questions: [
    {
      id: 1,
      question: 'Question text',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswer: 1,
      explanation: 'Explanation text',
    },
  ],
}

export function loadFromStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value !== null ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore storage errors
  }
}

export function validateQuiz(data) {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Invalid JSON structure.' }
  }

  if (!Array.isArray(data.questions) || data.questions.length === 0) {
    return { valid: false, error: 'Quiz must include at least one question.' }
  }

  for (let i = 0; i < data.questions.length; i++) {
    const q = data.questions[i]
    const num = i + 1

    if (!q.question || typeof q.question !== 'string') {
      return { valid: false, error: `Question ${num}: missing question text.` }
    }
    if (!Array.isArray(q.options) || q.options.length < 2) {
      return { valid: false, error: `Question ${num}: needs at least 2 options.` }
    }
    if (typeof q.correctAnswer !== 'number') {
      return { valid: false, error: `Question ${num}: correctAnswer must be a number index.` }
    }
    if (q.correctAnswer < 0 || q.correctAnswer >= q.options.length) {
      return { valid: false, error: `Question ${num}: correctAnswer index is out of range.` }
    }
  }

  const normalized = {
    title: data.title?.trim() || 'Uploaded Quiz',
    questions: data.questions.map((q, i) => ({
      id: q.id ?? i + 1,
      question: q.question.trim(),
      options: q.options.map((o) => String(o)),
      correctAnswer: q.correctAnswer,
      explanation: q.explanation?.trim() || 'No explanation provided.',
    })),
  }

  return { valid: true, data: normalized }
}

export function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function formatSessionDate(isoString) {
  return new Date(isoString).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
