import React, { useState } from 'react'
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  Link,
  Typography,
} from '@mui/material'
import { ArrowForward, LockOutlined, Phone } from '@mui/icons-material'
import FormTextField from '../components/FormTextField'
import AuthLayout from '../components/layout/AuthLayout'
import { AuthFormTitle, authAlertSx, authDividerSx } from '../components/layout/AuthFormShell'
import { useClientAuth } from '../contexts/ClientAuthContext'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function ClientLogin() {
  useDocumentTitle('Sign In')
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useClientAuth()
  const [telephone, setTelephone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/consignments'
  const successMessage = location.state?.message

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!telephone || !password) {
      setError('Please enter your phone number and password')
      return
    }
    setLoading(true)
    try {
      await login(telephone.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid telephone number or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      headline="Welcome back"
      subheadline="Sign in to manage your consignments, compliance documents, and clearance updates."
      footer={
        <Typography variant="body2" color="text.secondary">
          Need help?{' '}
          <Link component={RouterLink} to="/support" fontWeight={600}>
            Contact support
          </Link>
        </Typography>
      }
    >
      <AuthFormTitle
        title="Sign in"
        subtitle="Use your registered phone number and password to access your account."
      />

      {successMessage && (
        <Alert severity="success" sx={{ ...authAlertSx, mb: 2.5 }}>
          {successMessage}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ ...authAlertSx, mb: 2.5 }}>
          {error}
        </Alert>
      )}

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 0.25,
        }}
      >
        <FormTextField
          label="Phone Number"
          type="tel"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
          autoFocus
          disabled={loading}
          variant="auth"
          startAdornment={<Phone fontSize="small" sx={{ color: 'text.secondary' }} />}
          placeholder="+256700000000"
        />

        <FormTextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={loading}
          variant="auth"
          startAdornment={<LockOutlined fontSize="small" sx={{ color: 'text.secondary' }} />}
        />

        <Box sx={{ textAlign: 'right', mt: -0.5, mb: 1.5 }}>
          <Link
            component={RouterLink}
            to="/forgot-password"
            variant="body2"
            fontWeight={600}
            fontSize="0.8125rem"
            sx={{ color: 'primary.main' }}
          >
            Forgot password?
          </Link>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={loading}
          endIcon={!loading && <ArrowForward />}
          sx={{
            py: 1.5,
            fontWeight: 700,
            fontSize: '1rem',
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
        </Button>
      </Box>

      <Divider sx={authDividerSx}>
        <Typography variant="caption" color="text.secondary" fontWeight={700} letterSpacing="0.06em">
          NEW TO EPA CARRIERS?
        </Typography>
      </Divider>

      <Button
        component={RouterLink}
        to="/register"
        fullWidth
        variant="outlined"
        size="large"
        sx={{ py: 1.5, fontWeight: 600, borderWidth: 1.5, '&:hover': { borderWidth: 1.5 } }}
      >
        Create a client account
      </Button>
    </AuthLayout>
  )
}
