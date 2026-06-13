import React from 'react'
import { Box, Button, Card, CircularProgress, Stack, Typography } from '@mui/material'
import EPALogo from './EPALogo'
import { portalCardSx } from './portal/portalUi'

export function LoadingState({ message = 'Loading...' }) {
  return (
    <Card sx={{ ...portalCardSx, py: 8 }} elevation={0}>
      <Stack alignItems="center" spacing={2}>
        <CircularProgress color="primary" size={36} />
        <Typography color="text.secondary" fontWeight={500}>
          {message}
        </Typography>
      </Stack>
    </Card>
  )
}

export function AuthLoadingState() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
      gap={2}
      sx={{ background: 'linear-gradient(160deg, #0178A3 0%, #01A3DA 45%, #E6F5FC 100%)' }}
    >
      <EPALogo size={56} variant="onDark" />
      <CircularProgress color="inherit" sx={{ color: '#fff' }} />
    </Box>
  )
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <Card sx={{ ...portalCardSx, p: 4, textAlign: 'center' }} elevation={0}>
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          bgcolor: 'error.light',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 2,
        }}
      >
        <Typography variant="h5" color="error.main" fontWeight={800}>
          !
        </Typography>
      </Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2, maxWidth: 400, mx: 'auto' }}>
        {message || 'We could not load this data. Please check your connection and try again.'}
      </Typography>
      {onRetry && (
        <Button variant="contained" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </Card>
  )
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <Card sx={{ ...portalCardSx, py: 5, px: 3 }} elevation={0}>
      <Stack alignItems="center" textAlign="center" spacing={2}>
        {Icon && (
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: 2.5,
              bgcolor: '#E6F5FC',
              border: '1px solid #B8E4F4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon sx={{ fontSize: 36, color: '#E06810' }} />
          </Box>
        )}
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
        {description && (
          <Typography color="text.secondary" maxWidth={420} lineHeight={1.6}>
            {description}
          </Typography>
        )}
        {action}
      </Stack>
    </Card>
  )
}
