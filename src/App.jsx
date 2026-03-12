import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import ProjectList from './pages/ProjectList'
import DPRForm from './pages/DPRForm'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/projects" element={
            <ProtectedRoute><ProjectList /></ProtectedRoute>
          } />
          <Route path="/dpr" element={
            <ProtectedRoute><DPRForm /></ProtectedRoute>
          } />
          <Route path="/dpr/:projectId" element={
            <ProtectedRoute><DPRForm /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
