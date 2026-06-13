import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ClientAuthProvider } from './contexts/ClientAuthContext'
import ClientPrivateRoute from './components/layout/ClientPrivateRoute'
import ClientGuestRoute from './components/layout/ClientGuestRoute'
import ClientLayout from './components/layout/ClientLayout'

import LandingPage from './pages/LandingPage'
import ClientLogin from './pages/ClientLogin'
import Register from './pages/Register'
import ClientForgotPassword from './pages/ClientForgotPassword'
import ClientResetPassword from './pages/ClientResetPassword'
import ClientChangePassword from './pages/ClientChangePassword'
import ClientConsignments from './pages/ClientConsignments'
import ClientCompliance from './pages/ClientCompliance'
import ClientNotifications from './pages/ClientNotifications'
import ClientProfile from './pages/ClientProfile'
import ClientShipmentDetail from './pages/ClientShipmentDetail'
import ClientSupport from './pages/ClientSupport'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ClientAuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/login"
          element={
            <ClientGuestRoute>
              <ClientLogin />
            </ClientGuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <ClientGuestRoute>
              <Register />
            </ClientGuestRoute>
          }
        />
        <Route path="/forgot-password" element={<ClientForgotPassword />} />
        <Route path="/reset-password" element={<ClientResetPassword />} />

        <Route
          element={
            <ClientPrivateRoute>
              <ClientLayout />
            </ClientPrivateRoute>
          }
        >
          <Route path="/consignments" element={<ClientConsignments />} />
          <Route path="/compliance" element={<ClientCompliance />} />
          <Route path="/notifications" element={<ClientNotifications />} />
          <Route path="/profile" element={<ClientProfile />} />
          <Route path="/support" element={<ClientSupport />} />
          <Route path="/change-password" element={<ClientChangePassword />} />
          <Route path="/shipments/:shipmentId" element={<ClientShipmentDetail />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </ClientAuthProvider>
  )
}
