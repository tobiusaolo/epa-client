import React, { useState } from 'react'
import { Alert, Button, CircularProgress } from '@mui/material'
import FormTextField from '../components/FormTextField'
import { SectionCard } from '../components/portal/portalUi'
import { clientPortalAPI } from '../services/clientPortalApi'
import { toastSuccess } from '../utils/toast'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function ClientChangePassword() {
  useDocumentTitle('Change Password')
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (next !== confirm) {
      setError('New passwords do not match')
      return
    }
    if (next.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    try {
      await clientPortalAPI.changePassword(current, next)
      toastSuccess('Password updated successfully')
      setCurrent('')
      setNext('')
      setConfirm('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <SectionCard
      title="Change Password"
      subtitle="Keep your account secure with a strong, unique password."
      sx={{ maxWidth: 520 }}
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <form onSubmit={handleSubmit}>
        <FormTextField label="Current Password" type="password" value={current} onChange={(e) => setCurrent(e.target.value)} required />
        <FormTextField label="New Password" type="password" value={next} onChange={(e) => setNext(e.target.value)} required helperText="Minimum 8 characters" />
        <FormTextField label="Confirm New Password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        <Button type="submit" variant="contained" disabled={loading} sx={{ mt: 2, fontWeight: 700 }}>
          {loading ? <CircularProgress size={22} color="inherit" /> : 'Update Password'}
        </Button>
      </form>
    </SectionCard>
  )
}
