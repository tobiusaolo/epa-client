import React from 'react'
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material'
import { ArrowForward, CheckCircle, Warning, LocalShipping, Assignment, FolderOpen } from '@mui/icons-material'
import { BRAND_ORANGE, BRAND_ORANGE_DARK, BRAND_ORANGE_LIGHT, ICON_COLOR } from '../../constants/brand'

export const portalCardSx = {
  borderRadius: 0,
  border: '1px solid rgba(255, 255, 255, 0.6)',
  background: 'rgba(255, 255, 255, 0.75)',
  backdropFilter: 'blur(24px)',
  WebkitBackdropFilter: 'blur(24px)',
  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.04)',
  transition: 'box-shadow 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
}

export const portalCardHoverSx = {
  ...portalCardSx,
  '&:hover': {
    boxShadow: '0 8px 24px rgba(1, 120, 163, 0.1)',
    borderColor: '#B8E4F4',
    transform: 'translateY(-1px)',
  },
}

const ACCENT_STYLES = {
  primary: { bg: BRAND_ORANGE_LIGHT, color: ICON_COLOR },
  success: { bg: BRAND_ORANGE_LIGHT, color: BRAND_ORANGE },
  warning: { bg: BRAND_ORANGE_LIGHT, color: BRAND_ORANGE_DARK },
  error: { bg: '#FEF2F2', color: '#DC2626' },
  neutral: { bg: BRAND_ORANGE_LIGHT, color: ICON_COLOR },
}

function AccentIcon({ icon: Icon, accent = 'primary', size = 44 }) {
  const style = ACCENT_STYLES[accent] || ACCENT_STYLES.primary
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: 0,
        bgcolor: style.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Icon sx={{ color: style.color, fontSize: size * 0.5 }} />
    </Box>
  )
}

export function StatCard({ label, value, icon, accent = 'primary' }) {
  return (
    <Card sx={{ ...portalCardSx, height: '100%' }} elevation={0}>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ p: 2.25 }}>
        <AccentIcon icon={icon} accent={accent} />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h4" fontWeight={800} lineHeight={1.1} color="text.primary">
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary" fontWeight={500} noWrap>
            {label}
          </Typography>
        </Box>
      </Stack>
    </Card>
  )
}

export function StatGrid({ children }) {
  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {children}
    </Grid>
  )
}

export function SectionCard({ title, subtitle, action, children, sx = {}, contentSx = {} }) {
  return (
    <Card sx={{ ...portalCardSx, mb: 3, overflow: 'hidden', ...sx }} elevation={0}>
      {(title || action) && (
        <Box
          sx={{
            px: { xs: 2, sm: 2.5 },
            py: 1.75,
            bgcolor: '#FAFBFC',
            borderBottom: '1px solid #EEF2F6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            {title && (
              <Typography variant="subtitle2" fontWeight={700} color="text.primary">
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="caption" color="text.secondary" display="block" mt={0.25}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {action}
        </Box>
      )}
      <Box sx={{ p: { xs: 2, sm: 2.5 }, ...contentSx }}>{children}</Box>
    </Card>
  )
}

export function NotificationList({ children }) {
  return (
    <Card sx={{ ...portalCardSx, overflow: 'hidden' }} elevation={0}>
      {children}
    </Card>
  )
}

export function NotificationItem({
  title,
  message,
  timestamp,
  isRead,
  isCritical,
  icon: Icon,
  onClick,
}) {
  const accent = isCritical ? 'error' : 'primary'

  return (
    <Box
      onClick={onClick}
      role={!isRead && onClick ? 'button' : undefined}
      tabIndex={!isRead && onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (!isRead && onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick()
        }
      }}
      sx={{
        display: 'flex',
        gap: 2,
        px: { xs: 2, sm: 2.5 },
        py: 2,
        borderBottom: '1px solid #EEF2F6',
        bgcolor: isRead ? '#fff' : '#F8FCFE',
        cursor: !isRead && onClick ? 'pointer' : 'default',
        transition: 'background-color 0.15s ease',
        '&:last-child': { borderBottom: 0 },
        '&:hover': !isRead && onClick ? { bgcolor: '#F0F9FD' } : {},
      }}
    >
      <Box sx={{ position: 'relative', flexShrink: 0 }}>
        <AccentIcon icon={Icon} accent={accent} size={40} />
        {!isRead && (
          <Box
            sx={{
              position: 'absolute',
              top: -2,
              right: -2,
              width: 10,
              height: 10,
              borderRadius: 0,
              bgcolor: isCritical ? '#DC2626' : BRAND_ORANGE,
              border: '2px solid #fff',
            }}
          />
        )}
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={1}
          mb={0.5}
        >
          <Typography
            variant="body1"
            fontWeight={isRead ? 600 : 700}
            color="text.primary"
            sx={{ lineHeight: 1.4 }}
          >
            {title}
          </Typography>
          <Stack direction="row" spacing={0.75} flexShrink={0}>
            {isCritical && (
              <Chip
                label="Urgent"
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  bgcolor: '#FEF2F2',
                  color: '#B91C1C',
                  border: '1px solid #FECACA',
                  borderRadius: 0,
                }}
              />
            )}
            {!isRead && (
              <Chip
                label="Unread"
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  bgcolor: BRAND_ORANGE_LIGHT,
                  color: ICON_COLOR,
                  border: `1px solid ${BRAND_ORANGE}`,
                  borderRadius: 0,
                }}
              />
            )}
          </Stack>
        </Stack>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 1, lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
        >
          {message}
        </Typography>
        <Typography variant="caption" color="text.disabled" fontWeight={500}>
          {timestamp}
        </Typography>
      </Box>
    </Box>
  )
}

export function ConsignmentCard({ shipment, onClick, statusChipColor: getStatusColor }) {
  const status = shipment.status || 'Pending'
  return (
    <Card sx={portalCardHoverSx} elevation={0}>
      <CardActionArea onClick={onClick} sx={{ height: '100%' }}>
        <CardContent sx={{ p: 2.5 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <Box>
              <Typography variant="caption" color="text.secondary" fontWeight={600} letterSpacing={0.5}>
                SHIPMENT
              </Typography>
              <Typography variant="h6" fontWeight={800} lineHeight={1.2}>
                {shipment.shipment_number}
              </Typography>
            </Box>
            <Chip
              label={status}
              size="small"
              color={getStatusColor(status)}
              sx={{ fontWeight: 600, height: 26, borderRadius: 0 }}
            />
          </Stack>

          <Box
            sx={{
              p: 2,
              borderRadius: 0,
              bgcolor: '#F8FAFC',
              border: '1px solid #EEF2F6',
              mb: 2,
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" mb={0.25}>
                  Origin
                </Typography>
                <Typography variant="body2" fontWeight={600} noWrap>
                  {shipment.origin || 'TBD'}
                </Typography>
              </Box>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 0,
                  bgcolor: BRAND_ORANGE_LIGHT,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ArrowForward sx={{ color: ICON_COLOR, fontSize: 16 }} />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0, textAlign: 'right' }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" mb={0.25}>
                  Destination
                </Typography>
                <Typography variant="body2" fontWeight={600} noWrap>
                  {shipment.destination || 'TBD'}
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Typography variant="body2" color="primary.main" fontWeight={700}>
            View details
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export function ComplianceCard({ shipment, compliance, onManage }) {
  const { uploadedRequired, requiredTotal, progress, missingRequired } = compliance
  const isComplete = progress === 100
  const hasStarted = uploadedRequired > 0

  const cardIcon = isComplete ? CheckCircle : hasStarted ? Assignment : FolderOpen
  const iconAccent = isComplete ? 'success' : hasStarted ? 'warning' : 'neutral'
  const accents = {
    primary: { bg: BRAND_ORANGE_LIGHT, color: ICON_COLOR, border: BRAND_ORANGE },
    success: { bg: BRAND_ORANGE_LIGHT, color: BRAND_ORANGE, border: BRAND_ORANGE },
    warning: { bg: BRAND_ORANGE_LIGHT, color: BRAND_ORANGE_DARK, border: BRAND_ORANGE },
    neutral: { bg: BRAND_ORANGE_LIGHT, color: ICON_COLOR, border: BRAND_ORANGE },
  }
  const accent = accents[iconAccent] || accents.primary
  const CardIcon = cardIcon

  return (
    <Card sx={portalCardSx} elevation={0}>
      <CardContent sx={{ p: 2.5 }}>
        <Stack direction="row" spacing={2} mb={2.5}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              bgcolor: accent.bg,
              border: `1px solid ${accent.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <CardIcon sx={{ color: accent.color, fontSize: 26 }} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'flex-start', sm: 'flex-start' }}
              spacing={1}
            >
              <Box sx={{ minWidth: 0 }}>
                <Stack direction="row" spacing={0.75} alignItems="center" mb={0.25}>
                  <LocalShipping sx={{ fontSize: 14, color: ICON_COLOR }} />
                  <Typography variant="caption" color="text.secondary" fontWeight={600} letterSpacing={0.5}>
                    CONSIGNMENT
                  </Typography>
                </Stack>
                <Typography variant="h6" fontWeight={800} lineHeight={1.2} noWrap>
                  {shipment.shipment_number}
                </Typography>
                {(shipment.origin || shipment.destination) && (
                  <Typography variant="caption" color="text.secondary" display="block" mt={0.5} noWrap>
                    {shipment.origin || 'TBD'} → {shipment.destination || 'TBD'}
                  </Typography>
                )}
              </Box>
              <Chip
                icon={isComplete ? <CheckCircle sx={{ fontSize: '16px !important' }} /> : <Warning sx={{ fontSize: '16px !important' }} />}
                label={isComplete ? 'Complete' : `${progress}%`}
                size="small"
                sx={{
                  fontWeight: 700,
                  height: 28,
                  bgcolor: isComplete ? '#ECFDF5' : '#FFFBEB',
                  color: isComplete ? '#059669' : '#D97706',
                  border: `1px solid ${isComplete ? '#A7F3D0' : '#FDE68A'}`,
                  '& .MuiChip-icon': { color: 'inherit' },
                }}
              />
            </Stack>
          </Box>
        </Stack>

        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            Required documents
          </Typography>
          <Typography variant="body2" fontWeight={700} color={isComplete ? 'success.main' : 'warning.dark'}>
            {uploadedRequired} of {requiredTotal} types
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            mb: 1,
            borderRadius: 99,
            height: 8,
            bgcolor: '#EEF2F6',
            '& .MuiLinearProgress-bar': {
              borderRadius: 99,
              bgcolor: isComplete ? '#059669' : '#01A3DA',
            },
          }}
        />
        {!isComplete && missingRequired > 0 && (
          <Typography variant="caption" color="text.secondary" display="block" mb={2}>
            {missingRequired} required document type{missingRequired !== 1 ? 's' : ''} still missing
          </Typography>
        )}
        {isComplete && (
          <Typography variant="caption" color="success.main" fontWeight={600} display="block" mb={2}>
            All required documents uploaded
          </Typography>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={onManage}
          sx={{ fontWeight: 700, py: 1.25 }}
        >
          Manage Documents
        </Button>
      </CardContent>
    </Card>
  )
}

export function MessageBubble({ isClient, subject, message, time }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: isClient ? 'flex-end' : 'flex-start' }}>
      <Box sx={{ maxWidth: { xs: '92%', sm: '72%' } }}>
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          justifyContent={isClient ? 'flex-end' : 'flex-start'}
          mb={0.75}
        >
          <Typography variant="caption" fontWeight={700} color="text.secondary">
            {isClient ? 'You' : 'EPA Carriers Support'}
          </Typography>
          {time && (
            <Typography variant="caption" color="text.disabled">
              {time}
            </Typography>
          )}
        </Stack>
        <Box
          sx={{
            px: 2,
            py: 1.5,
            borderRadius: 0,
            bgcolor: isClient ? '#0178A3' : '#F8FAFC',
            color: isClient ? '#fff' : 'text.primary',
            border: isClient ? 'none' : '1px solid #E2E8F0',
          }}
        >
          {subject && (
            <Typography
              variant="subtitle2"
              fontWeight={700}
              sx={{ color: isClient ? '#fff' : 'text.primary', mb: 0.5 }}
            >
              {subject}
            </Typography>
          )}
          <Typography
            variant="body2"
            sx={{
              color: isClient ? 'rgba(255,255,255,0.95)' : 'text.primary',
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
            }}
          >
            {message}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export function DetailRowCard({ primary, secondary, action, onClick, icon: Icon, iconAccent = 'primary' }) {
  const accents = {
    primary: { bg: BRAND_ORANGE_LIGHT, color: ICON_COLOR, border: BRAND_ORANGE },
    success: { bg: BRAND_ORANGE_LIGHT, color: BRAND_ORANGE, border: BRAND_ORANGE },
    warning: { bg: BRAND_ORANGE_LIGHT, color: BRAND_ORANGE_DARK, border: BRAND_ORANGE },
    neutral: { bg: BRAND_ORANGE_LIGHT, color: ICON_COLOR, border: BRAND_ORANGE },
  }
  const accent = accents[iconAccent] || accents.primary

  return (
    <Card
      sx={{
        ...portalCardSx,
        mb: 1,
        '&:last-child': { mb: 0 },
        ...(onClick ? portalCardHoverSx : {}),
      }}
      elevation={0}
    >
      <Box
        onClick={onClick}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          px: 2,
          py: 1.5,
          cursor: onClick ? 'pointer' : 'default',
        }}
      >
        {Icon && (
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              bgcolor: accent.bg,
              border: `1px solid ${accent.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Icon sx={{ color: accent.color, fontSize: 22 }} />
          </Box>
        )}
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="body2" fontWeight={600} noWrap>
            {primary}
          </Typography>
          {secondary && (
            <Typography variant="caption" color="text.secondary" display="block" mt={0.25}>
              {secondary}
            </Typography>
          )}
        </Box>
        {action}
      </Box>
    </Card>
  )
}

export function statusChipColor(status = '') {
  const s = status.toLowerCase()
  if (s.includes('deliver') || s.includes('complete') || s.includes('cleared')) return 'success'
  if (s.includes('transit') || s.includes('progress') || s.includes('active')) return 'primary'
  if (s.includes('pending') || s.includes('hold') || s.includes('wait')) return 'warning'
  if (s.includes('cancel') || s.includes('reject') || s.includes('fail')) return 'error'
  return 'default'
}
