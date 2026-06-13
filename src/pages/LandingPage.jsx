import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Stack,
  Card,
  CardContent,
  Chip,
  Divider,
} from '@mui/material'
import {
  LocalShipping,
  Shield,
  NotificationsActive,
  SupportAgent,
  VerifiedUser,
  ArrowForward,
  CheckCircle,
  FlightTakeoff,
  DirectionsBoat,
  LocalShippingOutlined,
  Inventory2,
  Warehouse,
  Public,
  Speed,
  Phone,
  Email,
  LocationOn,
} from '@mui/icons-material'
import LandingNav from '../components/LandingNav'
import StoreBadges from '../components/StoreBadges'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { MOBILE_MOCKUP_BG, BRAND_ORANGE, BRAND_ORANGE_DARK, BRAND_ORANGE_LIGHT, HERO_GRADIENT, PAGE_HEADER_GRADIENT, ICON_COLOR } from '../constants/brand'

const serviceStats = [
  { icon: LocalShippingOutlined, value: '85%', label: 'Ground transport' },
  { icon: Inventory2, value: '78%', label: 'Cargo' },
  { icon: Speed, value: '65%', label: 'Logistics' },
  { icon: Warehouse, value: 'Secure', label: 'Warehousing' },
]

const heroServices = [
  { icon: LocalShippingOutlined, label: 'Cargo transportation' },
  { icon: LocalShipping, label: 'Ground shipping' },
  { icon: FlightTakeoff, label: 'Air freight' },
  { icon: DirectionsBoat, label: 'Ocean freight' },
  { icon: Inventory2, label: 'Packaging & storage' },
  { icon: Public, label: 'Road freight' },
]

const heroTransportModes = ['ROAD', 'AIR', 'TRAIN', 'SEA']

function HeroAnimatedHeadline() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % heroTransportModes.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  return (
    <Typography
      variant="h1"
      component="div"
      sx={{
        fontWeight: 800,
        fontSize: { xs: '2rem', sm: '2.5rem', md: '2.85rem', lg: '3.1rem' },
        lineHeight: 1.15,
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
      }}
    >
      <Box component="span" sx={{ display: 'block' }}>
        Transport by
      </Box>
      <Box
        component="span"
        sx={{
          display: 'block',
          position: 'relative',
          minHeight: { xs: '1.15em', md: '1.12em' },
          overflow: 'hidden',
          color: BRAND_ORANGE,
          mt: 0.25,
          textShadow: '0 2px 16px rgba(0, 0, 0, 0.15)',
        }}
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={heroTransportModes[index]}
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -48, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'block', position: 'relative' }}
          >
            {heroTransportModes[index]}
          </motion.span>
        </AnimatePresence>
      </Box>
    </Typography>
  )
}

const services = [
  {
    icon: LocalShippingOutlined,
    title: 'Cargo Transport',
    description: 'End-to-end cargo movement with reliable scheduling, tracking, and delivery across regional and international routes.',
  },
  {
    icon: LocalShipping,
    title: 'Ground Shipping',
    description: 'Efficient road freight solutions for domestic and cross-border shipments, backed by a dependable carrier network.',
  },
  {
    icon: FlightTakeoff,
    title: 'Air Freight',
    description: 'Time-critical air cargo services with global reach, customs coordination, and secure handling at every stage.',
  },
  {
    icon: DirectionsBoat,
    title: 'Ocean Freight',
    description: 'Cost-effective sea freight for bulk and containerised cargo, managed by experienced international trade professionals.',
  },
  {
    icon: Inventory2,
    title: 'Packaging & Storage',
    description: 'Professional packaging, labelling, and secure storage to protect your goods and streamline onward distribution.',
  },
  {
    icon: Public,
    title: 'Road Freight',
    description: 'Dedicated road freight for heavy, bulk, and general cargo — delivered safely, on time, and in full compliance.',
  },
]

const highlights = [
  {
    icon: Speed,
    title: 'Fast Worldwide Delivery',
    description:
      'An efficient transport network and world-class partnerships work together to move your cargo with speed, certainty, and success.',
    cta: 'Read More',
    href: '#services',
  },
  {
    icon: Shield,
    title: 'Safety & Compliance',
    description:
      'We uphold the highest standards of safety, regulatory compliance, and operational quality across every shipment we handle.',
    cta: 'Read More',
    href: '#trust',
  },
]

const features = [
  {
    icon: LocalShipping,
    title: 'Track Consignments',
    description: 'Real-time visibility from origin to destination — air, sea, road, and rail movements in one dashboard.',
  },
  {
    icon: Shield,
    title: 'Compliance Centre',
    description: 'Upload T1 forms, invoices, certificates of origin, and customs documents securely in one place.',
  },
  {
    icon: NotificationsActive,
    title: 'Instant Alerts',
    description: 'Stay ahead of clearance delays, document requests, and urgent actions with timely notifications.',
  },
  {
    icon: SupportAgent,
    title: 'Dedicated Support',
    description: 'Message the EPA Carriers team directly for expert help with your consignments and regulatory compliance.',
  },
]

const trustPoints = [
  'Deep expertise across international trade, logistics, management, and finance',
  'Cargo transport, ground shipping, air freight, ocean freight, and road freight',
  'Professional packaging, storage, and warehousing solutions',
  'Licensed, compliant, and trusted by importers and exporters across the region',
]

export default function LandingPage() {
  useDocumentTitle('')
  const navigate = useNavigate()

  return (
    <Box sx={{ bgcolor: '#fff', minHeight: '100vh', overflowX: 'hidden' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <LandingNav />

      {/* Hero */}
      <Box
        id="main-content"
        component="section"
        sx={{
          position: 'relative',
          minHeight: '100vh',
          '@supports (min-height: 100dvh)': {
            minHeight: '100dvh',
          },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          boxSizing: 'border-box',
          color: '#fff',
          overflow: 'hidden',
          backgroundImage: 'url(/hero-transport.jpg), url(/hero-logistics.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: HERO_GRADIENT,
            pointerEvents: 'none',
          }}
        />

        <Container
          maxWidth="lg"
          sx={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            py: { xs: 10, sm: 11, md: 12 },
            boxSizing: 'border-box',
          }}
        >
          <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center" sx={{ width: '100%' }}>
            <Grid item xs={12} md={6}>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Stack spacing={2.5}>
                <HeroAnimatedHeadline />

                <Typography
                  sx={{
                    fontSize: { xs: '1.05rem', md: '1.15rem' },
                    lineHeight: 1.55,
                    opacity: 0.95,
                    maxWidth: 500,
                    fontWeight: 400,
                  }}
                >
                  Welcome to your secure client portal — track consignments, upload customs documents,
                  and stay connected with the EPA Carriers team.
                </Typography>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button
                    size="large"
                    variant="contained"
                    endIcon={<ArrowForward />}
                    onClick={() => navigate('/register')}
                    sx={{
                      bgcolor: '#fff',
                      color: BRAND_ORANGE_DARK,
                      fontWeight: 700,
                      px: 3.5,
                      py: 1.5,
                      fontSize: '1rem',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                      '&:hover': { bgcolor: BRAND_ORANGE_LIGHT, transform: 'translateY(-1px)' },
                      transition: 'transform 0.2s',
                      '& .MuiSvgIcon-root': { color: BRAND_ORANGE_DARK },
                    }}
                  >
                    Open Client Portal
                  </Button>
                  <Button
                    size="large"
                    variant="outlined"
                    onClick={() => navigate('/login')}
                    sx={{
                      borderColor: 'rgba(255,255,255,0.6)',
                      borderWidth: 2,
                      color: '#fff',
                      fontWeight: 600,
                      px: 3.5,
                      py: 1.5,
                      '&:hover': { borderWidth: 2, borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
                    }}
                  >
                    Client Sign In
                  </Button>
                </Stack>

                <Grid container spacing={1.5} sx={{ pt: 0.5, maxWidth: 520 }}>
                  {serviceStats.map((s) => {
                    const StatIcon = s.icon
                    return (
                      <Grid item xs={6} sm={3} key={s.label}>
                        <Stack
                          alignItems="center"
                          spacing={0.75}
                          sx={{
                            px: 1,
                            py: 1.5,
                            borderRadius: 2,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.14)',
                            textAlign: 'center',
                          }}
                        >
                          <Box
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: '50%',
                              bgcolor: 'rgba(255,255,255,0.15)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <StatIcon sx={{ fontSize: 20, color: BRAND_ORANGE }} />
                          </Box>
                          <Typography variant="h6" fontWeight={800} lineHeight={1}>
                            {s.value}
                          </Typography>
                          <Typography variant="caption" sx={{ opacity: 0.85, fontWeight: 600, lineHeight: 1.2 }}>
                            {s.label}
                          </Typography>
                        </Stack>
                      </Grid>
                    )
                  })}
                </Grid>
                </Stack>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <Grid container spacing={2.5} justifyContent="center">
                  {heroServices.map(({ icon: Icon, label }, idx) => (
                    <Grid item xs={4} sm={4} key={label}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.2 + idx * 0.07 }}
                      >
                        <Stack alignItems="center" spacing={1.25} sx={{ textAlign: 'center' }}>
                          <Box
                            sx={{
                              width: { xs: 76, sm: 84 },
                              height: { xs: 76, sm: 84 },
                              borderRadius: '50%',
                              background: `linear-gradient(135deg, ${BRAND_ORANGE} 0%, ${BRAND_ORANGE_DARK} 100%)`,
                              p: '3px',
                              boxShadow: '0 10px 32px rgba(245, 130, 32, 0.25)',
                              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                              '@media (prefers-reduced-motion: no-preference)': {
                                '&:hover': {
                                  transform: 'translateY(-4px)',
                                  boxShadow: '0 16px 40px rgba(245, 130, 32, 0.32)',
                                },
                              },
                            }}
                          >
                            <Box
                              sx={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '50%',
                                bgcolor: '#FFFFFF',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Icon sx={{ fontSize: { xs: 30, sm: 34 }, color: BRAND_ORANGE_DARK }} />
                            </Box>
                          </Box>
                          <Typography
                            variant="caption"
                            sx={{
                              color: '#fff',
                              fontWeight: 700,
                              fontSize: { xs: '0.625rem', sm: '0.6875rem' },
                              lineHeight: 1.35,
                              maxWidth: 110,
                              display: 'block',
                              textTransform: 'uppercase',
                              letterSpacing: '0.06em',
                            }}
                          >
                            {label}
                          </Typography>
                        </Stack>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Service highlights */}
      <Box component="section" sx={{ py: { xs: 5, md: 6 }, bgcolor: '#FFFFFF', borderBottom: '1px solid #EEF2F6' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {highlights.map((item, idx) => (
              <Grid item xs={12} md={6} key={item.title}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      borderRadius: 3,
                      border: '1px solid #E8ECF0',
                      transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
                      '&:hover': {
                        boxShadow: '0 12px 40px rgba(1, 120, 163, 0.1)',
                        borderColor: 'primary.light',
                      },
                    }}
                  >
                    <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          bgcolor: BRAND_ORANGE_LIGHT,
                          border: `1px solid ${BRAND_ORANGE}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2,
                        }}
                      >
                        <item.icon sx={{ color: ICON_COLOR, fontSize: 26 }} />
                      </Box>
                      <Typography variant="h6" fontWeight={800} gutterBottom>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" lineHeight={1.75} sx={{ mb: 2 }}>
                        {item.description}
                      </Typography>
                      <Button
                        size="small"
                        endIcon={<ArrowForward />}
                        onClick={() => {
                          const el = document.querySelector(item.href)
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }}
                        sx={{ fontWeight: 700, px: 0 }}
                      >
                        {item.cta}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Services */}
      <Box component="section" id="services" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#FAFBFC' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
            <Typography
              variant="overline"
              sx={{ color: 'warning.main', fontWeight: 700, letterSpacing: 2, fontSize: '0.75rem' }}
            >
              OUR SERVICES
            </Typography>
            <Typography variant="h3" fontWeight={800} sx={{ mt: 1, mb: 2, fontSize: { xs: '1.75rem', md: '2.25rem' } }}>
              Complete logistics solutions under one roof
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 640, mx: 'auto', fontSize: '1.05rem', lineHeight: 1.7 }}>
              EPA Carriers provides a full spectrum of transport and logistics services — from cargo movement
              and road freight to air and ocean shipping, packaging, and secure warehousing.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {services.map((s, idx) => (
              <Grid item xs={12} sm={6} md={4} key={s.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  style={{ height: '100%' }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      border: '1px solid #E8ECF0',
                      borderRadius: 3,
                      bgcolor: '#fff',
                      transition: 'all 0.25s ease',
                      '@media (prefers-reduced-motion: no-preference)': {
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 16px 48px rgba(1, 163, 218, 0.12)',
                          borderColor: 'primary.light',
                        },
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3.5 }}>
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: 2.5,
                          bgcolor: BRAND_ORANGE_LIGHT,
                          border: `1px solid ${BRAND_ORANGE}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2.5,
                          boxShadow: '0 4px 14px rgba(245, 130, 32, 0.15)',
                        }}
                      >
                        <s.icon sx={{ color: ICON_COLOR, fontSize: 26 }} />
                      </Box>
                      <Typography variant="h6" fontWeight={700} gutterBottom>
                        {s.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                        {s.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features */}
      <Box component="section" id="features" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#FAFBFC' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
            <Typography
              variant="overline"
              sx={{ color: 'warning.main', fontWeight: 700, letterSpacing: 2, fontSize: '0.75rem' }}
            >
              CLIENT PORTAL
            </Typography>
            <Typography variant="h3" fontWeight={800} sx={{ mt: 1, mb: 2, fontSize: { xs: '1.75rem', md: '2.25rem' } }}>
              Everything you need in the EPA client portal
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', fontSize: '1.05rem', lineHeight: 1.7 }}>
              Registered clients can sign in to track consignments, manage compliance documents,
              receive alerts, and message our team — on web or mobile.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {features.map((f, idx) => (
              <Grid item xs={12} sm={6} md={3} key={f.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  style={{ height: '100%' }}
                >
                  <Card
                    elevation={0}
                    sx={{
                    height: '100%',
                    border: '1px solid #E8ECF0',
                    borderRadius: 3,
                    transition: 'all 0.25s ease',
                    bgcolor: '#fff',
                    '@media (prefers-reduced-motion: no-preference)': {
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 16px 48px rgba(1, 163, 218, 0.12)',
                        borderColor: 'primary.light',
                      },
                    },
                  }}
                >
                  <CardContent sx={{ p: 3.5 }}>
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 2.5,
                        bgcolor: BRAND_ORANGE_LIGHT,
                        border: `1px solid ${BRAND_ORANGE}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2.5,
                        boxShadow: '0 4px 14px rgba(245, 130, 32, 0.15)',
                      }}
                    >
                      <f.icon sx={{ color: ICON_COLOR, fontSize: 26 }} />
                    </Box>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {f.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                      {f.description}
                    </Typography>
                  </CardContent>
                </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Mobile app */}
      <Box
        component="section"
        id="mobile"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: '#FFFFFF',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid #EEF2F6',
          borderBottom: '1px solid #EEF2F6',
        }}
      >
        {/* Soft brand accent — decorative only */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            width: 480,
            height: 480,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(1,163,218,0.08) 0%, transparent 70%)',
            left: { xs: '-20%', md: '5%' },
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
            {/* Product showcase */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: 4,
                  overflow: 'hidden',
                  bgcolor: MOBILE_MOCKUP_BG,
                  border: '1px solid rgba(1, 120, 163, 0.1)',
                  boxShadow: '0 32px 64px -16px rgba(1, 90, 122, 0.18)',
                  p: { xs: 2.5, sm: 3, md: 4 },
                }}
              >
                <Box
                  component="img"
                  src="/mobile-app-mockup.png"
                  alt="EPA Carriers mobile app on iOS and Android"
                  sx={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: 2,
                  }}
                />
              </Box>
            </Grid>

            {/* Copy */}
            <Grid item xs={12} md={6}>
              <Chip
                label="MOBILE APP"
                size="small"
                sx={{
                  bgcolor: 'primary.main',
                  color: '#fff',
                  fontWeight: 700,
                  letterSpacing: 1,
                  mb: 2,
                }}
              />
              <Typography
                variant="h3"
                fontWeight={800}
                sx={{ mb: 2, fontSize: { xs: '1.75rem', md: '2.25rem' }, lineHeight: 1.2 }}
              >
                Logistics management in your pocket
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 3.5, fontSize: '1.05rem', lineHeight: 1.75 }}>
                Download the EPA Carriers app for Android and iOS. Track shipments, upload compliance documents,
                and receive clearance alerts — wherever your business takes you.
              </Typography>

              <Stack spacing={2} sx={{ mb: 4 }}>
                {['Real-time shipment tracking', 'Push notifications for clearance updates', 'Document upload from your phone'].map((item) => (
                  <Stack key={item} direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        bgcolor: 'primary.light',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <CheckCircle sx={{ color: ICON_COLOR, fontSize: 20 }} />
                    </Box>
                    <Typography fontWeight={600} color="text.primary">
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <StoreBadges height={52} />

              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2.5 }}>
                Search &quot;EPA Carriers&quot; on Google Play or the App Store
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Trust / Why EPA */}
      <Box component="section" id="trust" sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="stretch">
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  borderRadius: 4,
                  background: PAGE_HEADER_GRADIENT,
                  color: '#fff',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    top: -40,
                    right: -40,
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.08)',
                  }}
                />
                <CardContent sx={{ p: { xs: 4, md: 5 }, position: 'relative' }}>
                  <VerifiedUser sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
                  <Typography variant="h4" fontWeight={800} gutterBottom sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' } }}>
                    Why EPA Carriers?
                  </Typography>
                  <Typography sx={{ opacity: 0.92, mb: 3, lineHeight: 1.7, maxWidth: 440 }}>
                    With more than 25 years of experience, EPA Carriers combines deep industry knowledge
                    with a team of professionals spanning international trade, logistics, management, and finance —
                    delivering precise, compliant, and dependable freight services across Uganda and beyond.
                  </Typography>
                  <Stack spacing={1.5}>
                    {trustPoints.map((point) => (
                      <Stack key={point} direction="row" spacing={1.5} alignItems="flex-start">
                        <CheckCircle sx={{ fontSize: 20, mt: 0.25, opacity: 0.9 }} />
                        <Typography variant="body2" sx={{ opacity: 0.95, lineHeight: 1.6 }}>
                          {point}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  borderRadius: 4,
                  border: '1px solid #E8ECF0',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <CardContent sx={{ p: { xs: 4, md: 5 } }}>
                  <Typography variant="h5" fontWeight={800} gutterBottom>
                    Ready to work with us?
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
                    Create your client account to track consignments, manage documents, and connect
                    directly with our logistics and compliance team.
                  </Typography>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Button
                      variant="contained"
                      size="large"
                      endIcon={<ArrowForward />}
                      onClick={() => navigate('/register')}
                      sx={{ fontWeight: 700, px: 3 }}
                    >
                      Register Now
                    </Button>
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => navigate('/login')}
                      sx={{ fontWeight: 600, px: 3 }}
                    >
                      Sign In
                    </Button>
                  </Stack>
                  <Divider sx={{ my: 3 }} />
                  <Typography variant="body2" color="text.secondary">
                    Already approved? Use the same phone number and password on web and mobile.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          bgcolor: '#0F1419',
          color: '#fff',
          py: { xs: 5, md: 6 },
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 2, opacity: 0.9 }}>
                About Company
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.65, lineHeight: 1.8, mb: 2 }}>
                EPA Carriers and Logistics delivers high-quality transport, cargo, and logistics services
                across East Africa and worldwide — built on 25+ years of industry experience and professional excellence.
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.65, lineHeight: 1.7 }}>
                Plot 9, Bugolobi Road, Bugolobi
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.65, lineHeight: 1.7 }}>
                P.O Box 40094, Kampala
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 2, opacity: 0.9 }}>
                Contact Us
              </Typography>
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <Phone sx={{ fontSize: 18, opacity: 0.7, mt: 0.25 }} />
                  <Typography
                    component="a"
                    href="tel:+256414222687"
                    variant="body2"
                    sx={{
                      opacity: 0.65,
                      color: 'inherit',
                      textDecoration: 'none',
                      '&:hover': { opacity: 1, color: '#01A3DA' },
                    }}
                  >
                    TEL: (256) 414-222-687
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <Email sx={{ fontSize: 18, opacity: 0.7, mt: 0.25 }} />
                  <Typography
                    component="a"
                    href="mailto:info@epacarriers.com"
                    variant="body2"
                    sx={{
                      opacity: 0.65,
                      color: 'inherit',
                      textDecoration: 'none',
                      '&:hover': { opacity: 1, color: '#01A3DA' },
                    }}
                  >
                    EMAIL: info@epacarriers.com
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <LocationOn sx={{ fontSize: 18, opacity: 0.7, mt: 0.25 }} />
                  <Typography variant="body2" sx={{ opacity: 0.65, lineHeight: 1.7 }}>
                    LOCATION: Plot 9, Bugolobi Road
                  </Typography>
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 2, opacity: 0.9 }}>
                Portal
              </Typography>
              <Stack spacing={1} component="nav" aria-label="Portal links">
                {[
                  { label: 'Sign In', to: '/login' },
                  { label: 'Register', to: '/register' },
                  { label: 'Forgot Password', to: '/forgot-password' },
                ].map((link) => (
                  <Button
                    key={link.label}
                    component={RouterLink}
                    to={link.to}
                    sx={{
                      justifyContent: 'flex-start',
                      color: 'rgba(255,255,255,0.65)',
                      fontWeight: 500,
                      p: 0,
                      minWidth: 0,
                      '&:hover': { color: '#fff', bgcolor: 'transparent' },
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
              </Stack>
              <Button
                component="a"
                href="https://www.epacarriers.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  justifyContent: 'flex-start',
                  color: 'rgba(255,255,255,0.65)',
                  fontWeight: 500,
                  p: 0,
                  mt: 1.5,
                  display: 'block',
                  '&:hover': { color: '#fff', bgcolor: 'transparent' },
                }}
              >
                epacarriers.com
              </Button>
            </Grid>
          </Grid>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 4 }} />
          <Typography variant="body2" sx={{ opacity: 0.5, textAlign: 'center' }}>
            © {new Date().getFullYear()} EPA Carriers. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  )
}
