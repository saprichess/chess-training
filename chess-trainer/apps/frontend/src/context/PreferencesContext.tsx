import React, { createContext, useState, useEffect } from 'react'

export interface Preferences {
  theme: string
  pieceModel: string
  language: string
}

export interface PreferencesContextType {
  preferences: Preferences
  setTheme: (theme: string) => void
  setPieceModel: (model: string) => void
  setLanguage: (lang: string) => void
}

export const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined)

export const THEMES = {
  purple: { name: 'Purple Royal', bg: '#6D28D9', text: '#FFFFFF', card: '#1E1B4B', border: '#A78BFA' },
  blue: { name: 'Ocean Blue', bg: '#0369A1', text: '#FFFFFF', card: '#082F49', border: '#38BDF8' },
  dark: { name: 'Dark Mode', bg: '#0F172A', text: '#F1F5F9', card: '#1E293B', border: '#64748B' },
  forest: { name: 'Forest Green', bg: '#15803D', text: '#FFFFFF', card: '#166534', border: '#86EFAC' },
  sunset: { name: 'Sunset Orange', bg: '#EA580C', text: '#FFFFFF', card: '#92400E', border: '#FED7AA' },
  rose: { name: 'Rose Pink', bg: '#BE185D', text: '#FFFFFF', card: '#831843', border: '#FB7185' },
  cyan: { name: 'Cyan Neon', bg: '#0891B2', text: '#FFFFFF', card: '#164E63', border: '#06B6D4' },
  slate: { name: 'Slate Gray', bg: '#475569', text: '#FFFFFF', card: '#1E293B', border: '#94A3B8' },
  indigo: { name: 'Indigo Deep', bg: '#4F46E5', text: '#FFFFFF', card: '#312E81', border: '#C7D2FE' },
  amber: { name: 'Amber Gold', bg: '#B45309', text: '#FFFFFF', card: '#78350F', border: '#FCD34D' }
}

export const PIECE_MODELS = {
  classic: '♔♕♖♗♘♙',
  unicode: '♚♛♜♝♞♟',
  style1: '👑💎🎯🎪🐴♟',
  style2: '♗♕♖♘♔♙',
  minimal: 'K Q R B N P',
  numbers: '1 2 3 4 5 6',
  colors: '🟡🟠🔴🟢🔵🟣',
  symbols: '⬛⬜◼◻▲▼',
  emoji: '🤴👸🗼🏰🐎💂',
  arabic: 'ك ق ر ب ن ع'
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>({
    theme: 'purple',
    pieceModel: 'classic',
    language: 'fr'
  })

  useEffect(() => {
    const saved = localStorage.getItem('preferences')
    if (saved) {
      setPreferences(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('preferences', JSON.stringify(preferences))

    const theme = THEMES[preferences.theme as keyof typeof THEMES]
    if (theme) {
      document.documentElement.style.setProperty('--primary', theme.bg)
      document.documentElement.style.setProperty('--text', theme.text)
      document.documentElement.style.setProperty('--bg', theme.card)
      document.documentElement.style.setProperty('--card-bg', `color-mix(in srgb, ${theme.card}, white 8%)`)
      document.documentElement.style.setProperty('--text-light', `color-mix(in srgb, ${theme.text} 70%, transparent)`)
      document.documentElement.style.setProperty('--primary-lighter', `color-mix(in srgb, ${theme.card}, white 12%)`)
      document.documentElement.style.setProperty('--border', theme.border)
    }
  }, [preferences])

  return (
    <PreferencesContext.Provider value={{
      preferences,
      setTheme: (theme) => setPreferences(p => ({ ...p, theme })),
      setPieceModel: (model) => setPreferences(p => ({ ...p, pieceModel: model })),
      setLanguage: (lang) => setPreferences(p => ({ ...p, language: lang }))
    }}>
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  const context = React.useContext(PreferencesContext)
  if (!context) throw new Error('usePreferences must be used within PreferencesProvider')
  return context
}
