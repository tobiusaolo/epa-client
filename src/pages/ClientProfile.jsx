import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Button,
  Stack,
  Avatar,
  Chip,
} from '@mui/material'
import {
  Business,
  Email,
  Phone,
  Badge,
  Logout,
  Lock,
  HelpOutline,
  VerifiedUser,
} from '@mui/icons-material'
import { useClientAuth } from '../contexts/ClientAuthContext'
import PageHeader from '../components/PageHeader'
import { SectionCard, portalCardSx } from '../components/portal/portalUi'
import { PAGE_HEADER_GRADIENT } from '../constants/brand'
import useDocumentTitle from '../hooks/useDocumentTitle'

function InfoRow({ icon: Icon, label, value }) {
  return (
    <Stack
      direction="row"
      spacing={2}
      alignItems="center"
      sx={{
        py: 1.75,
        px: 2,
        borderRadius: 2,
        bgcolor: '#F8FAFC',
        border: '1px solid #EEF2F6',
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          bgcolor: '#E6F5FC',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Icon sx={{ color: '#E06810', fontSize: 20 }} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">
          {label}
        </Typography>
        <Typography variant="body1" fontWeight={600} noWrap title={value}>
          {value || '—'}
        </Typography>
      </Box>
    </Stack>
  )
}

export default function ClientProfile() {
  useDocumentTitle('Profile')
  const { client, logout } = useClientAuth()
  const navigate = useNavigate()

  const initials = client?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const statusLabel = client?.status
    ? client.status.charAt(0).toUpperCase() + client.status.slice(1)
    : 'Client'

  const isActive = (client?.status || '').toLowerCase() === 'active'

  return (
    <Box>
      <PageHeader overline="ACCOUNT" title="My Profile" subtitle="Manage your account and business details" />

      <Card
        elevation={0}
        sx={{
          ...portalCardSx,
          mb: 3,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            height: 100,
            background: PAGE_HEADER_GRADIENT,
          }}
        />
        <CardContent sx={{ pt: 0, pb: 3, px: 3 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems={{ xs: 'center', sm: 'flex-end' }}
            spacing={2}
            sx={{ mt: -5 }}
          >
            <Avatar
              sx={{
                width: 96,
                height: 96,
                border: '4px solid #fff',
                bgcolor: 'primary.main',
                fontSize: 32,
                fontWeight: 800,
                boxShadow: '0 8px 24px rgba(1, 120, 163, 0.2)',
              }}
            >
              {initials}
            </Avatar>
            <Box sx={{ flex: 1, textAlign: { xs: 'center', sm: 'left' }, pb: 0.5 }}>
              <Typography variant="h5" fontWeight={800}>
                {client?.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                {client?.company_name}
              </Typography>
            </Box>
            <Chip
              icon={<VerifiedUser />}
              label={statusLabel}
              color={isActive ? 'success' : 'default'}
              variant={isActive ? 'filled' : 'outlined'}
              sx={{ fontWeight: 600, mb: { sm: 0.5 } }}
            />
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <SectionCard title="Account Details" subtitle="Personal contact information">
            <Stack spacing={1.5}>
              <InfoRow icon={Badge} label="Full Name" value={client?.name} />
              <InfoRow icon={Email} label="Email" value={client?.email} />
              <InfoRow icon={Phone} label="Telephone" value={client?.telephone} />
            </Stack>
          </SectionCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <SectionCard title="Business Information" subtitle="Company and registration details">
            <Stack spacing={1.5}>
              <InfoRow icon={Business} label="Company" value={client?.company_name} />
              <InfoRow icon={Badge} label="TIN" value={client?.tin} />
              <InfoRow icon={Business} label="Account Status" value={statusLabel} />
            </Stack>
          </SectionCard>
        </Grid>
        <Grid item xs={12}>
          <SectionCard title="Quick actions" contentSx={{ py: 2 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button
                variant="outlined"
                startIcon={<Lock />}
                onClick={() => navigate('/change-password')}
                sx={{ fontWeight: 600, flex: { sm: 1 } }}
              >
                Change Password
              </Button>
              <Button
                variant="outlined"
                startIcon={<HelpOutline />}
                onClick={() => navigate('/support')}
                sx={{ fontWeight: 600, flex: { sm: 1 } }}
              >
                Contact Support
              </Button>
              <Button
                variant="contained"
                color="error"
                startIcon={<Logout />}
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
                sx={{ fontWeight: 700, flex: { sm: 1 } }}
              >
                Sign Out
              </Button>
            </Stack>
          </SectionCard>
        </Grid>
      </Grid>
    </Box>
  )
}
