import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'
import LandingPage from './pages/landing/LandingPage'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import VerifyEmailPage from './pages/auth/VerifyEmailPage'
import UrlCheckDetailPage from './pages/url-check/UrlCheckDetailPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import AssessmentPage from './pages/assessment/AssessmentPage'
import AssessmentResultPage from './pages/assessment/AssessmentResultPage'
import HistoryPage from './pages/history/HistoryPage'
import HistoryDetailPage from './pages/history/HistoryDetailPage'
import ProfilePage from './pages/profile/ProfilePage'

function GuestRoute({ children }) {
  const { user } = useAuth()
  return user ? <Navigate to="/dashboard" replace /> : children
}

function DashboardRoute({ children }) {
  return <ProtectedRoute><DashboardLayout>{children}</DashboardLayout></ProtectedRoute>
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
          <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/dashboard" element={<DashboardRoute><DashboardPage /></DashboardRoute>} />
          <Route path="/assessment" element={<DashboardRoute><AssessmentPage /></DashboardRoute>} />
          <Route path="/assessment/result" element={<DashboardRoute><AssessmentResultPage /></DashboardRoute>} />
          <Route path="/history" element={<DashboardRoute><HistoryPage /></DashboardRoute>} />
          <Route path="/history/:id" element={<DashboardRoute><HistoryDetailPage /></DashboardRoute>} />
          <Route path="/url-check/:id" element={<DashboardRoute><UrlCheckDetailPage /></DashboardRoute>} />
          <Route path="/profile" element={<DashboardRoute><ProfilePage /></DashboardRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
