import { useCallback, useEffect, useState } from 'react'

const MAILBOX_KEY = 'ddpo.mailbox.v1'
const USED_KEY = 'ddpo.used.v1'

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage can be full or blocked — the post office still works */
  }
}

export function useMailbox() {
  const [letters, setLetters] = useState(() => readJSON(MAILBOX_KEY, []))

  useEffect(() => {
    writeJSON(MAILBOX_KEY, letters)
  }, [letters])

  const keep = useCallback((letter) => {
    setLetters((current) => {
      if (current.some((item) => item.id === letter.id)) return current
      return [{ ...letter, savedAt: new Date().toISOString() }, ...current].slice(0, 24)
    })
  }, [])

  const letGo = useCallback((id) => {
    setLetters((current) => current.filter((item) => item.id !== id))
  }, [])

  return { letters, keep, letGo }
}

export function getUsedDrafts() {
  return readJSON(USED_KEY, [])
}

export function markDraftUsed(draftId) {
  const used = readJSON(USED_KEY, [])
  writeJSON(USED_KEY, [draftId, ...used.filter((id) => id !== draftId)].slice(0, 12))
}
