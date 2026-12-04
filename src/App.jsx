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
import AdminProfile from './features/admin/pages/AdminProfile/AdminProfile'
import AuditLog from './features/admin/pages/AuditLog/AuditLog'
import Overview from './features/admin/pages/Overview/Overview'
import Questions from './features/admin/pages/Questions/Questions'
import Recommendations from './features/admin/pages/Recommendations/Recommendations'
import Users from './features/admin/pages/Users/Users'

function GuestRoute({ children }) {
  const { user } = useAuth()
  return user
    ? <Navigate to={user.role === 'admin' ? '/admin/overview' : '/dashboard'} replace />
    : children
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

          <Route element={<ProtectedRoute allowedRole="user"><DashboardLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/assessment" element={<AssessmentPage />} />
            <Route path="/assessment/result" element={<AssessmentResultPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/history/:id" element={<HistoryDetailPage />} />
            <Route path="/url-check/:id" element={<UrlCheckDetailPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          <Route
            path="/admin"
            element={<ProtectedRoute allowedRole="admin"><DashboardLayout /></ProtectedRoute>}
          >
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="users" element={<Users />} />
            <Route path="questions" element={<Questions />} />
            <Route path="recommendations" element={<Recommendations />} />
            <Route path="audit-log" element={<AuditLog />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="*" element={<Navigate to="overview" replace />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
