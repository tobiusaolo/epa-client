import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useClientAuth } from '../../contexts/ClientAuthContext'
import { AuthLoadingState } from '../PageState'

/** Auth pages — redirect to the portal when already signed in. */
export default function ClientGuestRoute({ children }) {
  const { isAuthenticated, loading } = useClientAuth()
  const location = useLocation()

  if (loading) {
    return <AuthLoadingState />
  }

  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname || '/consignments'
    return <Navigate to={redirectTo} replace />
  }

  return children
}
