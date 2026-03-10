import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider'
import { SidebarProvider } from './context/SidebarContext'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import Home from './pages/Home'
import AmateurProfilePage from './pages/AmateurProfilePage'
import ExpertProfilePage from './pages/ExpertProfilePage'
import ContributePage from './pages/ContributePage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import HomeFeedPage from './pages/HomeFeedPage'
import CompleteProfilePage from './pages/CompleteProfilePage'

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <SidebarProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/home" element={<HomeFeedPage />} />
            <Route path="/profile/amateur" element={<AmateurProfilePage />} />
            <Route path="/profile/expert" element={<ExpertProfilePage />} />
            <Route path="/contribute" element={<ContributePage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/complete-profile" element={<CompleteProfilePage />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </SidebarProvider>
      </AuthProvider>
    </Router>
  )
}