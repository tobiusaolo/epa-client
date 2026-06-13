import React from 'react'
import { Box, Stack, Typography } from '@mui/material'
import { PAGE_HEADER_GRADIENT } from '../constants/brand'

export default function PageHeader({
  overline,
  title,
  subtitle,
  icon: Icon,
  action,
  center = false,
}) {
  const showIconRow = Icon && !overline

  return (
    <Box
      sx={{
        mb: 3,
        p: { xs: 2.5, sm: 3 },
        borderRadius: 3,
        background: PAGE_HEADER_GRADIENT,
        color: '#fff',
        textAlign: center ? 'center' : 'left',
        boxShadow: '0 8px 24px rgba(1, 120, 163, 0.2)',
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          {overline && (
            <Typography
              variant="overline"
              sx={{ opacity: 0.9, fontWeight: 700, letterSpacing: 1.2, display: 'block', mb: 0.5 }}
            >
              {overline}
            </Typography>
          )}
          <Stack direction="row" spacing={1.5} alignItems="center" mb={subtitle ? 0.5 : 0}>
            {showIconRow && (
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  bgcolor: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon fontSize="small" />
              </Box>
            )}
            <Typography variant="h4" fontWeight={800} sx={{ fontSize: { xs: '1.35rem', sm: '1.75rem' } }}>
              {title}
            </Typography>
          </Stack>
          {subtitle && (
            <Typography sx={{ opacity: 0.92, mt: 0.5, lineHeight: 1.5, maxWidth: 560 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        {action && <Box sx={{ flexShrink: 0 }}>{action}</Box>}
      </Stack>
    </Box>
  )
}
