import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { UserProvider } from './contexts/UserContext'
import { MealProvider } from './contexts/MealContext'
import Login from './pages/Login'
import Register from './pages/Register'
import ProfileSetup from './pages/ProfileSetup'
import Dashboard from './pages/Dashboard'
import FoodInput from './pages/FoodInput'
import FoodHistory from './pages/FoodHistory'
import NutritionTarget from './pages/NutritionTarget'
import Chatbot from './pages/Chatbot'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'

function AppContent() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route 
            path="/profile-setup" 
            element={
              <ProtectedRoute>
                <ProfileSetup />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/food-input" 
            element={
              <ProtectedRoute>
                <FoodInput />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/food-history" 
            element={
              <ProtectedRoute>
                <FoodHistory />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/nutrition-target" 
            element={
              <ProtectedRoute>
                <NutritionTarget />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/chatbot" 
            element={
              <ProtectedRoute>
                <Chatbot />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
        <Toaster position="top-right" />
      </div>
    </Router>
  )
}

function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <MealProvider>
          <AppContent />
        </MealProvider>
      </UserProvider>
    </AuthProvider>
  )
}

export default App



