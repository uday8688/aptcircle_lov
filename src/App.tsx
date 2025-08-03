import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { AuthProvider } from '@/hooks/useAuth'
import { ProtectedRoute, AdminRoute, OwnerRoute, TenantRoute, VendorRoute } from '@/components/auth/ProtectedRoute'
import { ROUTES } from '@/lib/constants'

import Index from '@/pages/Index'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import TenantDashboard from '@/pages/TenantDashboard'
import OwnerDashboard from '@/pages/OwnerDashboard'
import AdminDashboard from '@/pages/AdminDashboard'
import ServiceProviderDashboard from '@/pages/ServiceProviderDashboard'
import Payment from '@/pages/Payment'
import Maintenance from '@/pages/Maintenance'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'
import BackgroundVerification from '@/pages/BackgroundVerification'
import LeaseExtension from '@/pages/LeaseExtension'
import UtilityPayments from '@/pages/UtilityPayments'
import ServiceProviderManagement from '@/pages/ServiceProviderManagement'
import { DebugPanel } from '@/components/auth/DebugPanel'

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <Router>
        <AuthProvider>
            <Routes>
              <Route path={ROUTES.HOME} element={<Index />} />
              <Route path={ROUTES.LOGIN} element={<Login />} />
              <Route path={ROUTES.SIGNUP} element={<Signup />} />
              <Route path={ROUTES.CONTACT} element={<Contact />} />
              
              {/* Protected Routes */}
              <Route path={ROUTES.PAYMENT} element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              } />
              <Route path={ROUTES.MAINTENANCE} element={
                <ProtectedRoute>
                  <Maintenance />
                </ProtectedRoute>
              } />
              <Route path={ROUTES.BACKGROUND_VERIFICATION} element={
                <ProtectedRoute>
                  <BackgroundVerification />
                </ProtectedRoute>
              } />
              <Route path={ROUTES.LEASE_EXTENSION} element={
                <TenantRoute>
                  <LeaseExtension />
                </TenantRoute>
              } />
              <Route path={ROUTES.UTILITY_PAYMENTS} element={
                <ProtectedRoute>
                  <UtilityPayments />
                </ProtectedRoute>
              } />
              <Route path={ROUTES.SERVICE_PROVIDER_MANAGEMENT} element={
                <ProtectedRoute requiredPermission={{ resource: 'users', action: 'view' }}>
                  <ServiceProviderManagement />
                </ProtectedRoute>
              } />
              
              {/* Role-based Dashboard Routes */}
              <Route path={ROUTES.TENANT} element={
                <TenantRoute>
                  <TenantDashboard />
                </TenantRoute>
              } />
              <Route path={ROUTES.OWNER} element={
                <OwnerRoute>
                  <OwnerDashboard />
                </OwnerRoute>
              } />
              <Route path={ROUTES.ADMIN} element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              } />
              <Route path={ROUTES.VENDOR} element={
                <VendorRoute>
                  <ServiceProviderDashboard />
                </VendorRoute>
              } />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Toaster />
            {import.meta.env.DEV && <DebugPanel />}
        </AuthProvider>
      </Router>
    </ThemeProvider>
  )
}

export default App