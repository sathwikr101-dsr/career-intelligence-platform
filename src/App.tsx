import { Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider, useApp } from '@/lib/app-context'
import { AppLayout } from '@/components/layout/AppLayout'
import { LandingPage } from '@/pages/LandingPage'
import { AuthPage } from '@/pages/AuthPage'
import { OnboardingPage } from '@/pages/OnboardingPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { AssessmentPage } from '@/pages/AssessmentPage'
import { RoadmapPage } from '@/pages/RoadmapPage'
import { JobsPage } from '@/pages/JobsPage'
import { ResumePage } from '@/pages/ResumePage'
import { TrackerPage } from '@/pages/TrackerPage'
import { ChatbotPage } from '@/pages/ChatbotPage'
import { ProfilePage } from '@/pages/ProfilePage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useApp()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

function PublicOnly({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useApp()
  if (isAuthenticated) return <Navigate to="/app/dashboard" replace />
  return <>{children}</>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<PublicOnly><AuthPage mode="login" /></PublicOnly>} />
      <Route path="/register" element={<PublicOnly><AuthPage mode="register" /></PublicOnly>} />
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <OnboardingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="assessment" element={<AssessmentPage />} />
        <Route path="roadmap" element={<RoadmapPage />} />
        <Route path="jobs" element={<JobsPage />} />
        <Route path="resume" element={<ResumePage />} />
        <Route path="tracker" element={<TrackerPage />} />
        <Route path="chatbot" element={<ChatbotPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
