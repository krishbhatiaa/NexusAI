import { Routes, Route } from 'react-router-dom'
import { LandingPage } from '@/pages/landing/LandingPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { BuilderPage } from '@/pages/builder/BuilderPage'
import { WorkspacePage } from '@/pages/workspace/WorkspacePage'
import { CreateWorkspacePage } from '@/pages/workspace/CreateWorkspacePage'
import { ExecutionsPage } from '@/pages/executions/ExecutionsPage'
import { KnowledgePage } from '@/pages/knowledge/KnowledgePage'
import { ProtectedRoute } from '@/components/common/ProtectedRoute'
import { useAuthStore } from '@/stores/authStore'

export function AppRouter() {
  const { isAuthenticated } = useAuthStore()

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <DashboardPage /> : <LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/workspace/new" element={<ProtectedRoute><CreateWorkspacePage /></ProtectedRoute>} />
      <Route path="/workspace/:id" element={<ProtectedRoute><WorkspacePage /></ProtectedRoute>} />
      <Route path="/builder/:workflowId" element={<ProtectedRoute><BuilderPage /></ProtectedRoute>} />
      <Route path="/executions/:workflowId" element={<ProtectedRoute><ExecutionsPage /></ProtectedRoute>} />
    </Routes>
  )
}
