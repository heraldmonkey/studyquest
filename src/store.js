import { reactive, watch, computed } from 'vue'
import { GAMES, STICKERS, BANDS, bandFor, XP_PER_MIN, COINS_PER_MIN, BONUS_PLAY_COST } from './data/content'
import { getLesson } from './data/lessons/index.js'

const KEY = 'study-quest:v1'

const fresh = () => ({
  profile: null, // { name, grade }
  xp: 0, // total XP ever earned
  coins: 0,
  streak: { count: 0, best: 0, lastDay: null },
  sessions: [], // { id, subject, topic, minutes, xp, coins, at }
  activeSession: null, // { subject, topic, minutes, durationMs, endsAt, pausedRemaining, lessonId, lesson, quizBonus, lessonsDone }
  lessons: {}, // lessonId -> { best, total, attempts, lastAt }
  lastResult: null, // { xp, coins, unlockId, leveledUp }
  unlocks: [], // { id, gameId, at, played }
  stickers: {}, // emoji -> count
  lastGame: null,
  settings: { sound: true, testMode: false }
})

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...fresh(), ...JSON.parse(raw) }
  } catch (e) { /* storage unavailable: start fresh */ }
  return fresh()
}

const state = reactive(load())

watch(state, () => {
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch (e) { /* ignore */ }
}, { deep: true })

export const freshLessonState = () => ({ stage: 'learn', card: 0, p: 0, pWrong: [], pSolved: false, pHint: false, q: 0, qPicked: null, correct: 0, lastBonus: 0 })

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d) }

// ---- Levels: level L needs 100 * (L + 1) XP to reach the next one ----
export function levelInfo(totalXp) {
  let level = 1
  let rest = totalXp
  while (rest >= 100 * (level + 1)) { rest -= 100 * (level + 1); level++ }
  return { level, into: rest, need: 100 * (level + 1) }
}

const level = computed(() => levelInfo(state.xp))
const band = computed(() => bandFor(state.profile?.grade ?? 8))
const currentStreak = computed(() => {
  const { lastDay, count } = state.streak
  return lastDay === dayKey() || lastDay === yesterdayKey() ? count : 0
})
const unplayed = computed(() => state.unlocks.filter((u) => !u.played))

function pickGame() {
  const pool = BANDS[band.value].games
  const options = Object.keys(GAMES).filter((id) => GAMES[id].pool === pool && id !== state.lastGame)
  const id = options[Math.floor(Math.random() * options.length)]
  state.lastGame = id
  return id
}

function unlockGame() {
  const u = { id: uid(), gameId: pickGame(), at: Date.now(), played: false }
  state.unlocks.unshift(u)
  if (state.unlocks.length > 60) state.unlocks.length = 60
  return u
}

export const store = {
  state,
  level,
  band,
  currentStreak,
  unplayed,

  setProfile(name, grade) {
    state.profile = { name: name.trim() || 'Friend', grade: Number(grade) }
  },

  startSession(subject, topic, minutes, lessonId = null) {
    const durationMs = state.settings.testMode ? (lessonId ? 90000 : 15000) : minutes * 60000
    state.activeSession = {
      subject, topic, minutes, durationMs, endsAt: Date.now() + durationMs, pausedRemaining: null,
      lessonId, lesson: lessonId ? freshLessonState() : null, quizBonus: 0, lessonsDone: []
    }
  },

  // Switch the running session to another lesson (after finishing one early)
  startNextLesson(lessonId) {
    const s = state.activeSession; const l = getLesson(lessonId)
    if (!s || !l) return
    s.lessonId = lessonId; s.subject = l.subject; s.topic = l.title; s.lesson = freshLessonState()
  },

  // Record a finished quiz; returns bonus XP
  recordQuiz(lessonId, score, total) {
    const prev = state.lessons[lessonId] || { best: 0, total, attempts: 0 }
    state.lessons[lessonId] = { best: Math.max(prev.best, score), total, attempts: prev.attempts + 1, lastAt: Date.now() }
    const bonus = score * 2 + (score === total ? 5 : 0)
    const s = state.activeSession
    if (s) {
      s.quizBonus += bonus
      s.lessonsDone.push({ id: lessonId, title: getLesson(lessonId)?.title, score, total })
    }
    return bonus
  },

  // Timer has run out (rewards may still wait for a lesson in progress)
  timeUp() {
    const s = state.activeSession
    return !!s && s.pausedRemaining == null && Date.now() >= s.endsAt
  },

  remaining() {
    const s = state.activeSession
    if (!s) return 0
    if (s.pausedRemaining != null) return s.pausedRemaining
    return Math.max(0, s.endsAt - Date.now())
  },

  pause() {
    const s = state.activeSession
    if (s && s.pausedRemaining == null) s.pausedRemaining = Math.max(0, s.endsAt - Date.now())
  },

  resume() {
    const s = state.activeSession
    if (s && s.pausedRemaining != null) { s.endsAt = Date.now() + s.pausedRemaining; s.pausedRemaining = null }
  },

  setSessionSubject(subject) { if (state.activeSession) state.activeSession.subject = subject },

  cancelSession() { state.activeSession = null },

  // True if the session should finish now. During a lesson we wait until the quiz is done,
  // so a student is never pulled out mid-question; the lesson screen offers "Claim rewards".
  isDue() {
    const s = state.activeSession
    if (!this.timeUp()) return false
    return !s.lessonId || ['results', 'review'].includes(s.lesson?.stage)
  },

  completeSession() {
    const s = state.activeSession
    if (!s) return null
    const before = level.value.level
    const baseXp = Math.round(s.minutes * XP_PER_MIN)
    const quizBonus = s.quizBonus || 0
    const xp = baseXp + quizBonus
    const coins = Math.round(s.minutes * COINS_PER_MIN)
    state.xp += xp
    state.coins += coins
    state.sessions.unshift({ id: uid(), subject: s.subject, topic: s.topic, minutes: s.minutes, xp, coins, at: Date.now() })

    const today = dayKey()
    if (state.streak.lastDay !== today) {
      state.streak.count = state.streak.lastDay === yesterdayKey() ? state.streak.count + 1 : 1
      state.streak.lastDay = today
      state.streak.best = Math.max(state.streak.best, state.streak.count)
    }

    const u = unlockGame()
    state.lastResult = { xp, baseXp, quizBonus, lessonsDone: s.lessonsDone || [], coins, unlockId: u.id, leveledUp: level.value.level > before ? level.value.level : null }
    state.activeSession = null
    return state.lastResult
  },

  buyBonusPlay() {
    if (state.coins < BONUS_PLAY_COST) return null
    state.coins -= BONUS_PLAY_COST
    return unlockGame()
  },

  getUnlock(id) { return state.unlocks.find((u) => u.id === id) },

  finishGame(unlockId) {
    const u = this.getUnlock(unlockId)
    if (u) u.played = true
    const emoji = STICKERS[Math.floor(Math.random() * STICKERS.length)]
    state.stickers[emoji] = (state.stickers[emoji] || 0) + 1
    return emoji
  },

  reset() {
    Object.assign(state, fresh())
  }
}
