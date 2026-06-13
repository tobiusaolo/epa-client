import React from 'react'
import { Box, Stack, Typography } from '@mui/material'
import EPALogo from '../EPALogo'
import { BRAND_ORANGE, PAGE_HEADER_GRADIENT } from '../../constants/brand'

export function AuthFormBrandHeader() {
  return (
    <Stack alignItems="center" textAlign="center" spacing={1.5} sx={{ mb: 3.5 }}>
      <Box
        sx={{
          position: 'relative',
          display: 'inline-flex',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: -8,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(1,163,218,0.12) 0%, transparent 70%)',
          },
        }}
      >
        <EPALogo format="sidebar" size={56} />
      </Box>

      <Box>
        <Typography
          sx={{
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 800,
            fontSize: { xs: '1.35rem', sm: '1.5rem' },
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: '#111827',
          }}
        >
          EPA Carriers
        </Typography>
        <Typography
          sx={{
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 700,
            fontSize: '0.95rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: BRAND_ORANGE,
            mt: 0.35,
          }}
        >
          Client Portal
        </Typography>
      </Box>

      <Box
        sx={{
          width: 56,
          height: 3,
          borderRadius: 99,
          background: PAGE_HEADER_GRADIENT,
        }}
      />
    </Stack>
  )
}

export function AuthFormCard({ children, wide = false }) {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: wide ? 560 : 440,
        p: { xs: 2.5, sm: 3.5 },
        borderRadius: 3,
        bgcolor: '#FFFFFF',
        border: '1px solid #E8ECF0',
        boxShadow: '0 8px 32px rgba(15, 23, 42, 0.06), 0 2px 8px rgba(15, 23, 42, 0.04)',
      }}
    >
      {children}
    </Box>
  )
}

export function AuthFormTitle({ title, subtitle }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        variant="h5"
        fontWeight={800}
        sx={{
          fontFamily: '"Outfit", sans-serif',
          letterSpacing: '-0.01em',
          mb: subtitle ? 0.75 : 0,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  )
}

export const authAlertSx = {
  borderRadius: 2,
  border: '1px solid',
  '&.MuiAlert-standardSuccess': {
    bgcolor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  '&.MuiAlert-standardError': {
    bgcolor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  '&.MuiAlert-standardInfo': {
    bgcolor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
}

export const authDividerSx = {
  my: 3,
  '&::before, &::after': {
    borderColor: '#E8ECF0',
  },
}
