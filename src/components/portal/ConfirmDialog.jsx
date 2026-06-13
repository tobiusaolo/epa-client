import React from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Typography,
} from '@mui/material'
import { Close, DeleteOutline } from '@mui/icons-material'

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  loading = false,
  onClose,
  onConfirm,
  destructive = false,
}) {
  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          border: '1px solid #E2E8F0',
        },
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2.5,
          borderBottom: '1px solid #EEF2F6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography variant="h6" fontWeight={800}>
          {title}
        </Typography>
        <IconButton onClick={onClose} disabled={loading} aria-label="Close">
          <Close />
        </IconButton>
      </Box>
      <DialogContent sx={{ px: 3, py: 2.5 }}>
        <Typography color="text.secondary" lineHeight={1.6}>
          {message}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #EEF2F6', gap: 1 }}>
        <Button onClick={onClose} disabled={loading} variant="outlined" sx={{ fontWeight: 600 }}>
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          disabled={loading}
          variant="contained"
          color={destructive ? 'error' : 'primary'}
          startIcon={destructive ? <DeleteOutline /> : null}
          sx={{ fontWeight: 700 }}
        >
          {loading ? 'Please wait...' : confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
