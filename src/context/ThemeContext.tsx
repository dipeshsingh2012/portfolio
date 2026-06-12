import { createContext, useContext, useState, useMemo, useEffect, type ReactNode } from 'react'
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles'

type Mode = 'light' | 'dark'

interface ThemeContextValue {
  mode: Mode
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function initializeTheme(): Mode {
  const stored = localStorage.getItem('portfolio-theme')
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(initializeTheme)

  useEffect(() => {
    localStorage.setItem('portfolio-theme', mode)
  }, [mode])

  const toggleTheme = () => setMode(prev => (prev === 'light' ? 'dark' : 'light'))

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode },
        typography: { fontFamily: '"Inter", "Roboto", sans-serif' },
      }),
    [mode]
  )

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
