import React, { useEffect, useRef, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material'
import { Send, SupportAgent, ChatBubbleOutline, Schedule } from '@mui/icons-material'
import { format } from 'date-fns'
import PageHeader from '../components/PageHeader'
import FormTextField from '../components/FormTextField'
import RefetchIndicator from '../components/RefetchIndicator'
import { LoadingState, ErrorState, EmptyState } from '../components/PageState'
import { SectionCard, MessageBubble } from '../components/portal/portalUi'
import { toastSuccess, toastError } from '../utils/toast'
import useDocumentTitle from '../hooks/useDocumentTitle'
import {
  getQueryErrorMessage,
  useSupportMessageMutation,
  useSupportMessagesQuery,
} from '../hooks/usePortalQueries'

export default function ClientSupport() {
  useDocumentTitle('Support')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const threadEndRef = useRef(null)
  const { data: messages = [], isLoading, isFetching, error, refetch } = useSupportMessagesQuery()
  const sendMessage = useSupportMessageMutation()

  useEffect(() => {
    if (!isLoading && messages.length > 0) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isLoading])

  const send = async () => {
    if (!message.trim()) {
      toastError('Please enter a message')
      return
    }

    try {
      await sendMessage.mutateAsync({
        subject: subject.trim() || 'General Support',
        message: message.trim(),
      })
      toastSuccess('Message sent to the EPA Carriers support team')
      setMessage('')
      setSubject('')
    } catch (e) {
      toastError(e.response?.data?.detail || 'Could not send message')
    }
  }

  return (
    <Box>
      <PageHeader
        overline="HELP CENTRE"
        title="Feedback & Support"
        subtitle="Message our team about consignments, documents, or account questions. We typically respond within one business day."
        icon={SupportAgent}
      />

      <SectionCard title="New message" subtitle="Describe your issue and we'll get back to you">
        <Stack spacing={2}>
          <FormTextField
            label="Subject (optional)"
            placeholder="e.g. Missing customs document"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <FormTextField
            label="Message"
            placeholder="Tell us how we can help..."
            multiline
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <Box>
            <Button
              variant="contained"
              startIcon={<Send />}
              onClick={send}
              disabled={sendMessage.isPending || !message.trim()}
              sx={{ fontWeight: 700, px: 3, py: 1.25 }}
            >
              {sendMessage.isPending ? 'Sending...' : 'Send Message'}
            </Button>
          </Box>
        </Stack>
      </SectionCard>

      <SectionCard
        title="Conversation"
        subtitle={
          messages.length > 0
            ? `${messages.length} message${messages.length !== 1 ? 's' : ''} in this thread`
            : 'Your support history'
        }
        action={
          messages.length > 0 ? (
            <Chip
              icon={<Schedule fontSize="small" />}
              label="Mon–Fri · 8am–6pm EAT"
              size="small"
              variant="outlined"
              sx={{ fontWeight: 500 }}
            />
          ) : null
        }
      >
        <RefetchIndicator show={isFetching && !isLoading} />

        {isLoading && messages.length === 0 ? (
          <LoadingState message="Loading conversation..." />
        ) : error && messages.length === 0 ? (
          <ErrorState
            message={getQueryErrorMessage(error, 'Could not load messages')}
            onRetry={refetch}
          />
        ) : messages.length === 0 ? (
          <EmptyState
            icon={ChatBubbleOutline}
            title="No messages yet"
            description="Start a conversation with the EPA Carriers team using the form above."
          />
        ) : (
          <Stack spacing={2}>
            {messages.map((m, idx) => {
              const isClient = m.sender_type === 'client'
              const showDateDivider =
                idx === 0 ||
                format(new Date(m.created_at), 'PP') !==
                  format(new Date(messages[idx - 1].created_at), 'PP')

              return (
                <React.Fragment key={m.id}>
                  {showDateDivider && m.created_at && (
                    <Divider sx={{ my: 1 }}>
                      <Typography variant="caption" color="text.disabled" fontWeight={600}>
                        {format(new Date(m.created_at), 'PP')}
                      </Typography>
                    </Divider>
                  )}
                  <MessageBubble
                    isClient={isClient}
                    subject={m.subject}
                    message={m.message}
                    time={m.created_at ? format(new Date(m.created_at), 'p') : ''}
                  />
                </React.Fragment>
              )
            })}
            <div ref={threadEndRef} />
          </Stack>
        )}
      </SectionCard>
    </Box>
  )
}
