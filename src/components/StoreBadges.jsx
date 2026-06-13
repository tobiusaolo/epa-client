import React from 'react'
import { Box, Link } from '@mui/material'
import { PLAY_STORE_URL } from '../constants/brand'

const GOOGLE_PLAY_BADGE =
  'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png'
const APP_STORE_BADGE =
  'https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83'

export function StoreBadgeLink({ store, href, height = 52 }) {
  const isGoogle = store === 'google'
  const label = isGoogle
    ? 'Get EPA Carriers on Google Play'
    : 'Download EPA Carriers on the App Store'
  const src = isGoogle ? GOOGLE_PLAY_BADGE : APP_STORE_BADGE
  const width = isGoogle ? height * 3.38 : height * 3.01

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      sx={{
        display: 'inline-flex',
        lineHeight: 0,
        borderRadius: 2,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '@media (prefers-reduced-motion: no-preference)': {
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
          },
        },
        '&:focus-visible': {
          outline: '2px solid #01A3DA',
          outlineOffset: 3,
        },
      }}
    >
      <Box
        component="img"
        src={src}
        alt=""
        sx={{ height, width: 'auto', maxWidth: width, display: 'block' }}
      />
    </Link>
  )
}

export default function StoreBadges({
  playStoreUrl = PLAY_STORE_URL,
  appStoreUrl = 'https://apps.apple.com/app/epa-carriers',
  height = 52,
  direction = 'row',
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: direction === 'column' ? 'column' : { xs: 'column', sm: 'row' },
        gap: 2,
        alignItems: direction === 'column' ? 'flex-start' : { xs: 'center', sm: 'flex-start' },
      }}
    >
      <StoreBadgeLink store="google" href={playStoreUrl} height={height} />
      <StoreBadgeLink store="apple" href={appStoreUrl} height={height} />
    </Box>
  )
}
