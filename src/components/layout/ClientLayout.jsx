import React, { useState } from 'react'
import { Outlet, useNavigate, useLocation, useParams } from 'react-router-dom'
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import {
  Menu as MenuIcon,
  LocalShippingOutlined,
  ShieldOutlined,
  NotificationsOutlined,
  PersonOutline,
  HelpOutline,
  Logout,
  LockOutlined,
  ChevronRight,
} from '@mui/icons-material'
import { BRAND_ORANGE, BRAND_ORANGE_DARK, BRAND_ORANGE_LIGHT, PAGE_HEADER_GRADIENT, ICON_COLOR } from '../../constants/brand'
import EPALogo from '../EPALogo'
import { useClientAuth } from '../../contexts/ClientAuthContext'
import { useUnreadCountQuery } from '../../hooks/usePortalQueries'

const DRAWER_WIDTH = 280

const primaryNavItems = [
  { label: 'Consignments', path: '/consignments', icon: LocalShippingOutlined },
  { label: 'Compliance', path: '/compliance', icon: ShieldOutlined },
  { label: 'Notifications', path: '/notifications', icon: NotificationsOutlined, badge: true },
]

const bottomNavItems = [
  { label: 'Profile', path: '/profile', icon: PersonOutline },
  { label: 'Support', path: '/support', icon: HelpOutline },
]

const routeTitles = {
  '/consignments': 'Consignments',
  '/compliance': 'Compliance',
  '/notifications': 'Notifications',
  '/profile': 'Profile',
  '/support': 'Support',
  '/change-password': 'Change Password',
}

const routeSubtitles = {
  '/compliance': 'Upload and manage customs documents required for each consignment.',
  '/notifications': 'Stay informed about clearance updates, document requests, and urgent actions',
}

function getPageTitle(pathname) {
  if (pathname.startsWith('/shipments/')) return 'Shipment Detail'
  return routeTitles[pathname] || 'EPA Carriers'
}

function getPageSubtitle(pathname) {
  return routeSubtitles[pathname] || null
}

function NavSectionLabel({ children }) {
  return (
    <Typography
      variant="overline"
      sx={{
        display: 'block',
        px: 2.5,
        pt: 2.5,
        pb: 1,
        fontSize: '0.65rem',
        fontWeight: 700,
        letterSpacing: '0.12em',
        color: '#94A3B8',
      }}
    >
      {children}
    </Typography>
  )
}

export default function ClientLayout() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [mobileOpen, setMobileOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const { data: unreadCount = 0 } = useUnreadCountQuery()
  const navigate = useNavigate()
  const location = useLocation()
  const { shipmentId } = useParams()
  const { client, logout } = useClientAuth()

  const initials = client?.name
    ? client.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'CL'

  const pageTitle = getPageTitle(location.pathname)
  const pageSubtitle = getPageSubtitle(location.pathname)

  const renderNavItem = (item) => {
    const active = location.pathname.startsWith(item.path)
    const Icon = item.icon

    return (
      <ListItemButton
        key={item.path}
        selected={active}
        aria-current={active ? 'page' : undefined}
        onClick={() => {
          navigate(item.path)
          setMobileOpen(false)
        }}
        sx={{
          mx: 1.5,
          mb: 0.5,
          px: 1.5,
          py: 1.25,
          borderRadius: 2,
          position: 'relative',
          overflow: 'hidden',
          transition: 'background-color 0.2s ease, color 0.2s ease',
          color: active ? BRAND_ORANGE_DARK : '#64748B',
          bgcolor: active ? 'rgba(245, 130, 32, 0.1)' : 'transparent',
          '&::before': active
            ? {
                content: '""',
                position: 'absolute',
                left: 0,
                top: '18%',
                bottom: '18%',
                width: 3,
                borderRadius: 99,
                bgcolor: BRAND_ORANGE,
              }
            : {},
          '&:hover': {
            bgcolor: active ? 'rgba(245, 130, 32, 0.14)' : 'rgba(15, 23, 42, 0.04)',
          },
          '&.Mui-selected:hover': {
            bgcolor: 'rgba(245, 130, 32, 0.14)',
          },
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            mr: 1.5,
            bgcolor: active ? BRAND_ORANGE : BRAND_ORANGE_LIGHT,
            color: active ? '#fff' : ICON_COLOR,
            transition: 'all 0.2s ease',
            boxShadow: active ? '0 4px 12px rgba(245, 130, 32, 0.28)' : 'none',
          }}
        >
          {item.badge ? (
            <Badge
              badgeContent={unreadCount}
              color="error"
              max={99}
              sx={{
                '& .MuiBadge-badge': {
                  fontSize: '0.65rem',
                  minWidth: 16,
                  height: 16,
                  fontWeight: 700,
                },
              }}
            >
              <Icon sx={{ fontSize: 20 }} />
            </Badge>
          ) : (
            <Icon sx={{ fontSize: 20 }} />
          )}
        </Box>
        <ListItemText
          primary={item.label}
          primaryTypographyProps={{
            fontWeight: active ? 700 : 500,
            fontSize: '0.9rem',
            letterSpacing: '-0.01em',
          }}
        />
        {active && (
          <ChevronRight sx={{ fontSize: 18, color: BRAND_ORANGE, opacity: 0.7 }} />
        )}
      </ListItemButton>
    )
  }

  const drawer = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#FFFFFF',
      }}
    >
      {/* Brand header */}
      <Box
        sx={{
          px: 2,
          pt: 2.25,
          pb: 2,
          borderBottom: '1px solid #EEF2F6',
          bgcolor: '#FFFFFF',
        }}
      >
        <Stack direction="row" spacing={1.75} alignItems="center">
          <EPALogo format="sidebar" size={52} />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="subtitle1"
              fontWeight={800}
              lineHeight={1.2}
              sx={{ color: '#0F172A', letterSpacing: '-0.02em' }}
            >
              EPA Carriers
            </Typography>
            <Typography
              variant="caption"
              sx={{
                display: 'block',
                mt: 0.35,
                color: BRAND_ORANGE_DARK,
                fontWeight: 600,
                fontSize: '0.6875rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Client Portal
            </Typography>
          </Box>
        </Stack>
        <Box
          sx={{
            mt: 1.5,
            height: 3,
            borderRadius: 99,
            background: PAGE_HEADER_GRADIENT,
          }}
        />
      </Box>

      {/* Primary navigation */}
      <Box sx={{ flex: 1, overflowY: 'auto', py: 0.5 }}>
        <NavSectionLabel>Main menu</NavSectionLabel>
        <List disablePadding aria-label="Main navigation">
          {primaryNavItems.map(renderNavItem)}
        </List>

        <NavSectionLabel>Account</NavSectionLabel>
        <List dense disablePadding aria-label="Account navigation">
          {bottomNavItems.map(renderNavItem)}
        </List>
      </Box>

      {/* User card */}
      <Box sx={{ p: 2, borderTop: '1px solid #EEF2F6' }}>
        <Box
          sx={{
            p: 1.75,
            borderRadius: 2,
            bgcolor: '#F8FAFC',
            border: '1px solid #EEF2F6',
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: '#0178A3',
                fontSize: 14,
                fontWeight: 700,
                boxShadow: '0 4px 12px rgba(1, 120, 163, 0.2)',
              }}
            >
              {initials}
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="body2" fontWeight={700} noWrap sx={{ color: '#0F172A' }}>
                {client?.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap display="block">
                {client?.company_name || 'Client account'}
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F1F5F9' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          color: 'text.primary',
          borderBottom: '1px solid #E2E8F0',
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: `${DRAWER_WIDTH}px` },
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 64, sm: pageSubtitle ? 72 : 64 }, px: { xs: 2, sm: 3 } }}>
          {isMobile && (
            <IconButton
              edge="start"
              onClick={() => setMobileOpen(!mobileOpen)}
              sx={{
                mr: 1,
                color: '#64748B',
                bgcolor: '#F1F5F9',
                '&:hover': { bgcolor: '#E2E8F0' },
              }}
              aria-label="Open navigation menu"
            >
              <MenuIcon />
            </IconButton>
          )}
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{
                fontSize: { xs: '1.05rem', sm: '1.2rem' },
                lineHeight: 1.3,
                color: '#0F172A',
                letterSpacing: '-0.02em',
              }}
            >
              {pageTitle}
              {shipmentId && location.pathname.startsWith('/shipments/') && (
                <Typography
                  component="span"
                  variant="body2"
                  sx={{ ml: 1, color: '#64748B', fontWeight: 500 }}
                >
                  #{shipmentId.slice(0, 8)}
                </Typography>
              )}
            </Typography>
            {pageSubtitle && (
              <Typography
                variant="body2"
                sx={{
                  mt: 0.25,
                  lineHeight: 1.45,
                  color: '#64748B',
                  fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                  maxWidth: 640,
                }}
              >
                {pageSubtitle}
              </Typography>
            )}
          </Box>
          <IconButton
            onClick={(e) => setAnchorEl(e.currentTarget)}
            aria-label="Open account menu"
            sx={{ p: 0.5 }}
          >
            <Avatar
              sx={{
                width: 38,
                height: 38,
                bgcolor: '#0178A3',
                fontSize: 14,
                fontWeight: 700,
                border: '2px solid #E6F5FC',
                boxShadow: '0 2px 8px rgba(1, 120, 163, 0.15)',
              }}
            >
              {initials}
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            slotProps={{
              paper: {
                sx: {
                  mt: 1,
                  minWidth: 200,
                  borderRadius: 2,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 12px 32px rgba(15, 23, 42, 0.1)',
                },
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #EEF2F6' }}>
              <Typography variant="body2" fontWeight={700}>
                {client?.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {client?.email}
              </Typography>
            </Box>
            <MenuItem
              onClick={() => {
                setAnchorEl(null)
                navigate('/profile')
              }}
              sx={{ py: 1.25, fontWeight: 500 }}
            >
              <PersonOutline fontSize="small" sx={{ mr: 1.5, color: ICON_COLOR }} />
              Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchorEl(null)
                navigate('/change-password')
              }}
              sx={{ py: 1.25, fontWeight: 500 }}
            >
              <LockOutlined fontSize="small" sx={{ mr: 1.5, color: ICON_COLOR }} />
              Change Password
            </MenuItem>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem
              onClick={() => {
                logout()
                navigate('/login')
              }}
              sx={{ py: 1.25, fontWeight: 600, color: 'error.main' }}
            >
              <Logout fontSize="small" sx={{ mr: 1.5 }} />
              Sign Out
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }} aria-label="Sidebar">
        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={isMobile ? mobileOpen : true}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              borderRight: '1px solid #E2E8F0',
              boxShadow: isMobile ? undefined : '4px 0 24px rgba(15, 23, 42, 0.04)',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        id="main-content"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          mt: pageSubtitle ? { xs: '64px', sm: '72px' } : '64px',
          p: { xs: 2, sm: 3 },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}
