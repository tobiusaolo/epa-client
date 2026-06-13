import React, { useMemo, useState } from 'react'
import {
  Box,
  Button,
  Grid,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material'
import {
  NotificationsOutlined,
  MarkEmailRead,
  PriorityHigh,
  MailOutline,
  InfoOutlined,
} from '@mui/icons-material'
import { format, isToday, isYesterday } from 'date-fns'
import RefetchIndicator from '../components/RefetchIndicator'
import { LoadingState, ErrorState, EmptyState } from '../components/PageState'
import {
  StatCard,
  StatGrid,
  SectionCard,
  NotificationList,
  NotificationItem,
} from '../components/portal/portalUi'
import { toastSuccess } from '../utils/toast'
import useDocumentTitle from '../hooks/useDocumentTitle'
import {
  getQueryErrorMessage,
  useNotificationMutations,
  useNotificationsQuery,
} from '../hooks/usePortalQueries'

function formatNotifDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (isToday(d)) return `Today · ${format(d, 'p')}`
  if (isYesterday(d)) return `Yesterday · ${format(d, 'p')}`
  return format(d, 'PPp')
}

export default function ClientNotifications() {
  useDocumentTitle('Notifications')
  const [filter, setFilter] = useState('all')
  const { data: notifications = [], isLoading, isFetching, error, refetch } = useNotificationsQuery()
  const { markRead, markAllRead } = useNotificationMutations()

  const stats = useMemo(() => {
    const unread = notifications.filter((n) => !n.is_read).length
    const critical = notifications.filter((n) => n.type === 'urgent' || n.priority === 'high').length
    return { total: notifications.length, unread, critical }
  }, [notifications])

  const filtered = notifications.filter((n) => {
    if (filter === 'unread') return !n.is_read
    if (filter === 'critical') return n.type === 'urgent' || n.priority === 'high'
    return true
  })

  const handleMarkRead = (id) => {
    markRead.mutate(id)
  }

  const handleMarkAllRead = async () => {
    await markAllRead.mutateAsync()
    toastSuccess('All notifications marked as read')
  }

  if (isLoading && notifications.length === 0) {
    return <LoadingState message="Loading notifications..." />
  }

  if (error && notifications.length === 0) {
    return (
      <ErrorState
        message={getQueryErrorMessage(error, 'Could not load notifications')}
        onRetry={refetch}
      />
    )
  }

  return (
    <Box>
      <RefetchIndicator show={isFetching && !isLoading} />

      <StatGrid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Total" value={stats.total} icon={NotificationsOutlined} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Unread" value={stats.unread} icon={MailOutline} accent="warning" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Critical" value={stats.critical} icon={PriorityHigh} accent="error" />
        </Grid>
      </StatGrid>

      <SectionCard
        title="Filter notifications"
        action={
          stats.unread > 0 ? (
            <Button
              size="small"
              startIcon={<MarkEmailRead />}
              onClick={handleMarkAllRead}
              disabled={markAllRead.isPending}
              variant="outlined"
              sx={{ fontWeight: 600, borderRadius: 9999 }}
            >
              Mark all read
            </Button>
          ) : null
        }
        contentSx={{ p: 1.5 }}
      >
        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={(_, v) => v && setFilter(v)}
          fullWidth
          sx={{
            bgcolor: '#F1F5F9',
            borderRadius: 9999,
            p: 0.5,
            '& .MuiToggleButton-root': {
              py: 1,
              fontWeight: 600,
              textTransform: 'none',
              border: 'none !important',
              borderRadius: '9999px !important',
              color: 'text.secondary',
              '&.Mui-selected': {
                bgcolor: '#fff',
                color: 'primary.main',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08)',
              },
            },
          }}
        >
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="unread">Unread</ToggleButton>
          <ToggleButton value="critical">Critical</ToggleButton>
        </ToggleButtonGroup>
      </SectionCard>

      {filtered.length === 0 ? (
        <EmptyState
          icon={NotificationsOutlined}
          title={filter === 'all' ? 'All caught up!' : 'No notifications in this filter'}
          description={
            filter === 'all'
              ? 'You have no notifications right now. Updates about your consignments will appear here.'
              : 'Try switching to a different filter.'
          }
        />
      ) : (
        <NotificationList>
          {filtered.map((n) => {
            const isCritical = n.type === 'urgent' || n.priority === 'high'
            return (
              <NotificationItem
                key={n.id}
                title={n.title}
                message={n.message}
                timestamp={formatNotifDate(n.created_at)}
                isRead={n.is_read}
                isCritical={isCritical}
                icon={isCritical ? PriorityHigh : InfoOutlined}
                onClick={!n.is_read ? () => handleMarkRead(n.id) : undefined}
              />
            )
          })}
        </NotificationList>
      )}
    </Box>
  )
}
