import React from 'react'
import { Box, Container, Paper, Typography, Link as MuiLink } from '@mui/material'
import { Link } from 'react-router-dom'
import EPALogo from '../EPALogo'
import { AUTH_GRADIENT } from '../../constants/brand'

export default function ClientAuthShell({ title, subtitle, children, footer, wide = false }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: AUTH_GRADIENT,
      }}
    >
      <Box sx={{ py: 2, px: 3 }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <EPALogo size={48} variant="onDark" />
        </Link>
      </Box>
      <Container
        maxWidth={wide ? 'md' : 'sm'}
        sx={{ flex: 1, display: 'flex', alignItems: wide ? 'flex-start' : 'center', pb: 4, pt: wide ? 1 : 0 }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
            width: '100%',
            maxHeight: wide ? 'none' : undefined,
          }}
        >
          <Typography variant="h4" fontWeight={800} gutterBottom>
            {title}
          </Typography>
          {subtitle && (
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              {subtitle}
            </Typography>
          )}
          {children}
          {footer}
        </Paper>
      </Container>
      <Box sx={{ textAlign: 'center', pb: 3 }}>
        <MuiLink component={Link} to="/" underline="hover" color="primary.dark" fontWeight={600}>
          ← Back to home
        </MuiLink>
      </Box>
    </Box>
  )
}
