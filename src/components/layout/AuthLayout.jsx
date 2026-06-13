import React from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, Container, Link, Stack, Typography, Divider } from '@mui/material'
import {
  ArrowBack,
  DescriptionOutlined,
  LocalShippingOutlined,
  SupportAgentOutlined,
} from '@mui/icons-material'
import EPALogo from '../EPALogo'
import { AuthFormBrandHeader, AuthFormCard } from './AuthFormShell'
import {
  AUTH_GRADIENT,
  BRAND_ORANGE,
  BRAND_ORANGE_LIGHT,
  PAGE_HEADER_GRADIENT,
} from '../../constants/brand'

const TRUST_POINTS = [
  {
    icon: LocalShippingOutlined,
    title: 'Live consignment tracking',
    description: 'Monitor shipments from origin through customs to final delivery.',
  },
  {
    icon: DescriptionOutlined,
    title: 'Secure document uploads',
    description: 'Submit customs and compliance files in one organised workspace.',
  },
  {
    icon: SupportAgentOutlined,
    title: 'Dedicated EPA support',
    description: 'Stay connected with the team handling your clearance and logistics.',
  },
]

const TRUST_STATS = [
  { value: '25+', label: 'Years of service' },
  { value: '24/7', label: 'Portal access' },
  { value: '100%', label: 'Client-focused' },
]

const AUTH_HEADER_MIN_HEIGHT = { xs: 64, md: 88 }

function TrustPointCard({ icon: Icon, title, description }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1.75,
        p: 1.75,
        borderRadius: 2,
        bgcolor: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.14)',
        backdropFilter: 'blur(12px)',
        transition: 'background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
        '&:hover': {
          bgcolor: 'rgba(255,255,255,0.12)',
          borderColor: 'rgba(255,255,255,0.22)',
          transform: 'translateX(4px)',
        },
      }}
    >
      <Box
        sx={{
          width: 44,
          height: 44,
          flexShrink: 0,
          borderRadius: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 100%)',
          border: '1px solid rgba(255,255,255,0.18)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
        }}
      >
        <Icon sx={{ fontSize: 22, color: BRAND_ORANGE_LIGHT }} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" fontWeight={700} sx={{ mb: 0.35, lineHeight: 1.35 }}>
          {title}
        </Typography>
        <Typography variant="caption" sx={{ opacity: 0.82, lineHeight: 1.55, display: 'block' }}>
          {description}
        </Typography>
      </Box>
    </Box>
  )
}

export default function AuthLayout({
  children,
  headline,
  subheadline,
  badge,
  footer,
  wide = false,
}) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
      {/* Brand panel */}
      <Box
        sx={{
          position: 'relative',
          flex: { md: '0 0 44%' },
          minHeight: { xs: 220, md: '100vh' },
          display: 'flex',
          flexDirection: 'column',
          color: '#fff',
          overflow: 'hidden',
          bgcolor: '#0A3D52',
        }}
      >
        {/* Background layers */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/hero-transport.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.18,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: AUTH_GRADIENT,
            opacity: 0.92,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 70% 55% at 85% 15%, rgba(245,130,32,0.28) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 10% 85%, rgba(1,163,218,0.22) 0%, transparent 55%)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: 0.35,
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Header */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            px: { xs: 3, md: 4 },
            py: { xs: 2, md: 3 },
            minHeight: AUTH_HEADER_MIN_HEIGHT,
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Link component={RouterLink} to="/" underline="none" sx={{ display: 'inline-flex' }}>
            <Stack direction="row" alignItems="center" spacing={1.75}>
              <EPALogo format="sidebar" size={48} variant="onDark" />
              <Box>
                <Typography
                  sx={{
                    fontFamily: '"Outfit", sans-serif',
                    fontWeight: 800,
                    fontSize: '1.05rem',
                    lineHeight: 1.2,
                    letterSpacing: '-0.01em',
                  }}
                >
                  EPA Carriers
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    opacity: 0.78,
                    mt: 0.2,
                  }}
                >
                  CLIENT PORTAL
                </Typography>
              </Box>
            </Stack>
          </Link>
        </Box>

        {/* Marketing content */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            flex: 1,
            px: { xs: 3, md: 5 },
            pt: 0,
            pb: { xs: 3, md: 4 },
            display: { xs: 'none', sm: 'flex' },
            flexDirection: 'column',
          }}
        >
          <Box sx={{ maxWidth: 420 }}>
            {badge && (
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  px: 1.5,
                  py: 0.6,
                  mb: 2,
                  borderRadius: 9999,
                  bgcolor: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    bgcolor: BRAND_ORANGE,
                    mr: 1,
                    boxShadow: `0 0 10px ${BRAND_ORANGE}`,
                  }}
                />
                <Typography variant="caption" fontWeight={700} letterSpacing="0.04em">
                  {badge}
                </Typography>
              </Box>
            )}

            <Typography
              variant="overline"
              sx={{
                display: 'block',
                color: BRAND_ORANGE_LIGHT,
                fontWeight: 700,
                letterSpacing: '0.16em',
                fontSize: '0.7rem',
                mb: 1.25,
              }}
            >
              SECURE CLIENT ACCESS
            </Typography>

            <Typography
              variant="h3"
              fontWeight={800}
              sx={{
                fontFamily: '"Outfit", sans-serif',
                fontSize: { sm: '1.85rem', md: '2.35rem' },
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                mb: 1.5,
              }}
            >
              {headline}
            </Typography>

            <Box
              sx={{
                width: 48,
                height: 4,
                borderRadius: 99,
                background: PAGE_HEADER_GRADIENT,
                mb: 2,
              }}
            />

            <Typography
              sx={{
                opacity: 0.9,
                fontSize: '1.02rem',
                lineHeight: 1.65,
                mb: 3,
                maxWidth: 380,
              }}
            >
              {subheadline}
            </Typography>
          </Box>

          <Stack spacing={1.25} sx={{ maxWidth: 420 }}>
            {TRUST_POINTS.map((point) => (
              <TrustPointCard key={point.title} {...point} />
            ))}
          </Stack>

          <Box sx={{ mt: 'auto', pt: 4, maxWidth: 420 }}>
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mb: 2.5 }} />
            <Stack
              direction="row"
              divider={
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ borderColor: 'rgba(255,255,255,0.14)', my: 0.5 }}
                />
              }
              spacing={2}
              justifyContent="space-between"
            >
              {TRUST_STATS.map((stat) => (
                <Box key={stat.label} sx={{ flex: 1, textAlign: 'center' }}>
                  <Typography
                    sx={{
                      fontFamily: '"Outfit", sans-serif',
                      fontWeight: 800,
                      fontSize: '1.35rem',
                      lineHeight: 1,
                      color: BRAND_ORANGE_LIGHT,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.72, fontWeight: 500, mt: 0.5, display: 'block' }}>
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>

        {/* Bottom accent */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            display: { xs: 'none', sm: 'block' },
            height: 4,
            background: PAGE_HEADER_GRADIENT,
          }}
        />
      </Box>

      {/* Form panel */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: { md: '100vh' },
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
        }}
      >
        <Box
          sx={{
            px: { xs: 3, sm: 4, md: 6 },
            py: { xs: 2, md: 3 },
            minHeight: AUTH_HEADER_MIN_HEIGHT,
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid #F1F5F9',
          }}
        >
          <Link
            component={RouterLink}
            to="/"
            underline="hover"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              color: 'text.secondary',
              fontWeight: 600,
              fontSize: '0.875rem',
            }}
          >
            <ArrowBack sx={{ fontSize: 18 }} />
            Back to home
          </Link>
        </Box>

        <Container
          maxWidth={false}
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            overflow: 'auto',
            px: { xs: 3, sm: 4, md: 6 },
            pt: { xs: 2, md: 3 },
            pb: 4,
            width: '100%',
          }}
        >
          <Box sx={{ width: '100%', maxWidth: wide ? 560 : 440 }}>
            <AuthFormBrandHeader />
            <AuthFormCard wide={wide}>{children}</AuthFormCard>
          </Box>
        </Container>

        {footer && (
          <Box sx={{ px: 3, pb: 4, textAlign: 'center', width: '100%' }}>
            {footer}
          </Box>
        )}
      </Box>
    </Box>
  )
}
