import math from './math.js'
import science from './science.js'
import english from './english.js'
import history from './history.js'

// To add lessons for other grades, add objects with band: 'little' | 'middle' | 'senior'.
export const LESSONS = [...math, ...science, ...english, ...history]

export const getLesson = (id) => LESSONS.find((l) => l.id === id) || null
export const lessonsFor = (subject, band) => LESSONS.filter((l) => l.subject === subject && l.band === band)
