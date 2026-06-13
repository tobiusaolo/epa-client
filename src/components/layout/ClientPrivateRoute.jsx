import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useClientAuth } from '../../contexts/ClientAuthContext'
import { AuthLoadingState } from '../PageState'

export default function ClientPrivateRoute({ children }) {
  const { isAuthenticated, loading } = useClientAuth()
  const location = useLocation()

  if (loading) {
    return <AuthLoadingState />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}
