import React, { useState, useEffect } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import EPALogo from './EPALogo'
import { BRAND_ORANGE, BRAND_ORANGE_DARK } from '../constants/brand'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Client Portal', href: '#features' },
  { label: 'Mobile App', href: '#mobile' },
  { label: 'About Us', href: '#trust' },
]

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function LandingNav() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const elevated = useScrollTrigger({ disableHysteresis: true, threshold: 24 })

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const linkSx = {
    color: elevated ? 'text.primary' : '#fff',
    fontWeight: 600,
    fontSize: '0.9375rem',
    px: 1.5,
    py: 0.75,
    borderRadius: 9999,
    '&:hover': {
      bgcolor: elevated ? 'rgba(1, 163, 218, 0.08)' : 'rgba(255,255,255,0.1)',
      color: elevated ? BRAND_ORANGE_DARK : '#fff',
    },
  }

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: elevated ? 'rgba(255,255,255,0.92)' : 'transparent',
          backdropFilter: elevated ? 'blur(16px)' : 'none',
          borderBottom: elevated ? '1px solid rgba(0,0,0,0.06)' : 'none',
          transition: 'background-color 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: { xs: 1, md: 1.25 }, minHeight: { xs: 64, md: 72 } }}>
            <Box
              component={RouterLink}
              to="/"
              sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
            >
              <EPALogo size={44} variant={elevated ? 'default' : 'onDark'} />
            </Box>

            <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' } }}>
              {navLinks.map((item) => (
                <Button key={item.href} onClick={() => scrollTo(item.href)} sx={linkSx}>
                  {item.label}
                </Button>
              ))}
            </Stack>

            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
              <Button onClick={() => navigate('/login')} sx={linkSx}>
                Sign In
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate('/register')}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  fontWeight: 700,
                  px: 2.5,
                  bgcolor: elevated ? BRAND_ORANGE : '#fff',
                  color: elevated ? '#fff' : BRAND_ORANGE_DARK,
                  boxShadow: elevated ? '0 4px 14px rgba(245, 130, 32, 0.35)' : '0 4px 14px rgba(0,0,0,0.15)',
                  '&:hover': {
                    bgcolor: elevated ? BRAND_ORANGE_DARK : '#FFF0E0',
                    boxShadow: '0 6px 20px rgba(245, 130, 32, 0.35)',
                  },
                }}
              >
                Open Client Portal
              </Button>
            </Stack>

            <IconButton
              onClick={() => setMobileOpen(true)}
              sx={{ display: { md: 'none' }, color: elevated ? 'text.primary' : '#fff' }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 300, p: 2 } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <IconButton onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {navLinks.map((item) => (
            <ListItemButton
              key={item.href}
              onClick={() => {
                scrollTo(item.href)
                setMobileOpen(false)
              }}
              sx={{ borderRadius: 9999, mb: 0.5 }}
            >
              <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
            </ListItemButton>
          ))}
        </List>
        <Stack spacing={1.5} sx={{ mt: 3 }}>
          <Button fullWidth variant="outlined" onClick={() => { navigate('/login'); setMobileOpen(false) }}>
            Sign In
          </Button>
          <Button
            fullWidth
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={() => { navigate('/register'); setMobileOpen(false) }}
          >
            Get Started
          </Button>
        </Stack>
      </Drawer>
    </>
  )
}
