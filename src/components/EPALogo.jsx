import React, { useState } from 'react'
import { Box, Typography } from '@mui/material'
import { OFFICIAL_LOGO_SRC } from '../constants/brand'

/**
 * Official EPA logo (`epa-logo.png`).
 *
 * @param {number} size - Used for circle format diameter
 * @param {number} height - Logo height (official/sidebar format) or circle diameter fallback
 * @param {number} width - Optional width for official format container
 * @param {'default'|'onDark'|'white'} variant - on dark/colored backgrounds
 * @param {'circle'|'official'|'sidebar'} format
 */
const EPALogo = ({
  size,
  height = 48,
  width,
  variant = 'default',
  format = 'circle',
  sx = {},
}) => {
  const [imgError, setImgError] = useState(false)
  const diameter = size || height || 48
  const onDark = variant === 'white' || variant === 'onDark'
  const logoHeight = height || size || 48

  if (format === 'sidebar' && !imgError) {
    return (
      <Box
        sx={{
          width: diameter + 6,
          height: diameter + 6,
          minWidth: diameter + 6,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #01A3DA 0%, #0178A3 100%)',
          p: '3px',
          flexShrink: 0,
          boxShadow: '0 4px 14px rgba(1, 120, 163, 0.28)',
          ...sx,
        }}
      >
        <Box
          sx={{
            width: diameter,
            height: diameter,
            borderRadius: '50%',
            overflow: 'hidden',
            bgcolor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            component="img"
            src={OFFICIAL_LOGO_SRC}
            alt="EPA Carriers"
            onError={() => setImgError(true)}
            sx={{
              width: '118%',
              height: '118%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
            }}
          />
        </Box>
      </Box>
    )
  }

  if (format === 'official' && !imgError) {
    return (
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#FFFFFF',
          borderRadius: 2,
          px: 1.25,
          py: 0.75,
          width: width || 'auto',
          maxWidth: '100%',
          boxShadow: onDark
            ? '0 4px 16px rgba(0, 0, 0, 0.2)'
            : '0 2px 8px rgba(1, 120, 163, 0.12)',
          ...sx,
        }}
      >
        <Box
          component="img"
          src={OFFICIAL_LOGO_SRC}
          alt="EPA Carriers"
          onError={() => setImgError(true)}
          sx={{
            height: logoHeight,
            width: 'auto',
            maxWidth: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </Box>
    )
  }

  if (imgError) {
    return (
      <Box
        sx={{
          width: diameter,
          height: diameter,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#fff',
          border: '2px solid',
          borderColor: onDark ? 'rgba(255,255,255,0.3)' : 'primary.light',
          flexShrink: 0,
          ...sx,
        }}
        aria-label="EPA Carriers"
      >
        <Typography
          sx={{
            fontWeight: 800,
            color: '#01A3DA',
            fontSize: diameter * 0.28,
            lineHeight: 1,
          }}
        >
          EPA
        </Typography>
      </Box>
    )
  }

  return (
    <Box
      component="span"
      sx={{
        width: diameter + 6,
        height: diameter + 6,
        minWidth: diameter + 6,
        borderRadius: '50%',
        background: onDark
          ? 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.75) 100%)'
          : 'linear-gradient(135deg, #01A3DA 0%, #0178A3 100%)',
        p: '3px',
        flexShrink: 0,
        display: 'inline-flex',
        boxShadow: onDark
          ? '0 4px 16px rgba(0, 0, 0, 0.2)'
          : '0 4px 14px rgba(1, 120, 163, 0.22)',
        ...sx,
      }}
    >
      <Box
        sx={{
          width: diameter,
          height: diameter,
          borderRadius: '50%',
          overflow: 'hidden',
          bgcolor: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box
          component="img"
          src={OFFICIAL_LOGO_SRC}
          alt="EPA Carriers"
          onError={() => setImgError(true)}
          sx={{
            width: '118%',
            height: '118%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
          }}
        />
      </Box>
    </Box>
  )
}

export default EPALogo
