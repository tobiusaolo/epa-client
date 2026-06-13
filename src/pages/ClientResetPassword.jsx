import React, { useState } from 'react'
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom'
import { Alert, Button, CircularProgress, Link } from '@mui/material'
import FormTextField from '../components/FormTextField'
import ClientAuthShell from '../components/layout/ClientAuthShell'
import { clientPortalAPI } from '../services/clientPortalApi'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function ClientResetPassword() {
  useDocumentTitle('Reset Password')
  const navigate = useNavigate()
  const location = useLocation()
  const [token, setToken] = useState(location.state?.token || '')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const identifier = location.state?.identifier

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!token || !password || !confirm) {
      setError('All fields are required')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    try {
      await clientPortalAPI.resetPassword(token.trim(), password)
      navigate('/login', { state: { message: 'Password updated successfully. Please sign in with your new password.' } })
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to reset password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ClientAuthShell
      title="Set New Password"
      subtitle={
        identifier
          ? `Create a new password for ${identifier}.`
          : 'Enter your reset code and choose a new password.'
      }
      footer={
        <Link component={RouterLink} to="/login" fontWeight={600} sx={{ mt: 3, display: 'block', textAlign: 'center' }}>
          Back to sign in
        </Link>
      }
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {token ? (
        <Alert severity="info" sx={{ mb: 2 }}>
          Your reset code has been pre-filled. Enter it below if you need to change it.
        </Alert>
      ) : (
        <Alert severity="info" sx={{ mb: 2 }}>
          Check your email or SMS for a reset code. If you did not receive one, go back and request again.
        </Alert>
      )}
      <form onSubmit={handleSubmit}>
        <FormTextField label="Reset Code" value={token} onChange={(e) => setToken(e.target.value)} required />
        <FormTextField label="New Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required helperText="Minimum 8 characters" />
        <FormTextField label="Confirm Password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        <Button type="submit" fullWidth variant="contained" size="large" disabled={loading} sx={{ mt: 2, py: 1.5, fontWeight: 700 }}>
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Update Password'}
        </Button>
      </form>
    </ClientAuthShell>
  )
}
