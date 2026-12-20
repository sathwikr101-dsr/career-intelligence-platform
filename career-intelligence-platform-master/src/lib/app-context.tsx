import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { currentUser as defaultUser, applications as defaultApps, upcomingTasks as defaultTasks, roadmapPhases as defaultRoadmap } from './data'

type User = typeof defaultUser & { onboarded?: boolean }

type AppContextValue = {
  user: User
  setUser: React.Dispatch<React.SetStateAction<User>>
  isAuthenticated: boolean
  login: (email: string, name?: string) => void
  logout: () => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
  applications: typeof defaultApps
  setApplications: React.Dispatch<React.SetStateAction<typeof defaultApps>>
  tasks: typeof defaultTasks
  setTasks: React.Dispatch<React.SetStateAction<typeof defaultTasks>>
  roadmap: typeof defaultRoadmap
  setRoadmap: React.Dispatch<React.SetStateAction<typeof defaultRoadmap>>
  savedJobs: string[]
  toggleSaveJob: (id: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

const STORAGE_KEY = 'careerpath_app_v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const saved = loadState()
  const [user, setUser] = useState<User>(saved?.user || { ...defaultUser, onboarded: true })
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(saved?.isAuthenticated ?? false)
  const [theme, setTheme] = useState<'light' | 'dark'>(saved?.theme || 'light')
  const [applications, setApplications] = useState(saved?.applications || defaultApps)
  const [tasks, setTasks] = useState(saved?.tasks || defaultTasks)
  const [roadmap, setRoadmap] = useState(saved?.roadmap || defaultRoadmap)
  const [savedJobs, setSavedJobs] = useState<string[]>(saved?.savedJobs || ['j2', 'j6'])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user, isAuthenticated, theme, applications, tasks, roadmap, savedJobs }),
    )
  }, [user, isAuthenticated, theme, applications, tasks, roadmap, savedJobs])

  const value = useMemo(
    () => ({
      user,
      setUser,
      isAuthenticated,
      login: (email: string, name?: string) => {
        setUser((u) => ({ ...u, email, name: name || u.name, firstName: (name || u.name).split(' ')[0], onboarded: !!name ? false : u.onboarded }))
        setIsAuthenticated(true)
      },
      logout: () => {
        setIsAuthenticated(false)
      },
      theme,
      toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
      applications,
      setApplications,
      tasks,
      setTasks,
      roadmap,
      setRoadmap,
      savedJobs,
      toggleSaveJob: (id: string) => setSavedJobs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    }),
    [user, isAuthenticated, theme, applications, tasks, roadmap, savedJobs],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
