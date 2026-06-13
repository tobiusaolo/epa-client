import { LinearProgress, Box } from '@mui/material'

import { BRAND_ORANGE } from '../constants/brand'

export default function RefetchIndicator({ show }) {
  if (!show) return null

  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 2,
        mx: { xs: -2, sm: -3 },
        mt: { xs: -2, sm: -3 },
        mb: 2,
      }}
    >
      <LinearProgress
        sx={{
          height: 2,
          bgcolor: 'rgba(1, 163, 218, 0.08)',
          '& .MuiLinearProgress-bar': { bgcolor: BRAND_ORANGE },
        }}
      />
    </Box>
  )
}
