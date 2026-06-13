import React, { useEffect, useMemo } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import { Close, Download, Description } from '@mui/icons-material'
import {
  canPreviewInline,
  createBlobUrl,
  downloadBase64Document,
  isPreviewableImage,
  revokeBlobUrl,
} from '../../utils/documentPreview'

export default function DocumentPreviewDialog({ open, document, onClose }) {
  const previewUrl = useMemo(() => {
    if (!open || !document?.file_data) return null
    return createBlobUrl({
      file_data: document.file_data,
      mime_type: document.mime_type,
    })
  }, [open, document?.file_data, document?.mime_type])

  useEffect(() => {
    return () => revokeBlobUrl(previewUrl)
  }, [previewUrl])

  const title = document?.title || document?.file_name || 'Document'
  const mime = document?.mime_type || ''
  const inline = canPreviewInline(mime)

  const handleDownload = () => {
    downloadBase64Document({
      file_data: document?.file_data,
      mime_type: document?.mime_type,
      file_name: document?.file_name || title,
    })
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          border: '1px solid #E2E8F0',
          maxHeight: '90vh',
        },
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2,
          borderBottom: '1px solid #EEF2F6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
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
            <Description sx={{ color: '#E06810' }} />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap>
              {title}
            </Typography>
            {document?.file_name && document.file_name !== title && (
              <Typography variant="caption" color="text.secondary" noWrap display="block">
                {document.file_name}
              </Typography>
            )}
          </Box>
        </Stack>
        <IconButton onClick={onClose} aria-label="Close preview">
          <Close />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 0, bgcolor: '#F8FAFC', minHeight: 360 }}>
        {!document?.file_data || !previewUrl ? (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography color="text.secondary">No preview available for this document.</Typography>
          </Box>
        ) : inline && isPreviewableImage(mime) ? (
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 360 }}>
            <Box
              component="img"
              src={previewUrl}
              alt={title}
              sx={{ maxWidth: '100%', maxHeight: '70vh', borderRadius: 1, boxShadow: 1 }}
            />
          </Box>
        ) : inline ? (
          <Box
            component="iframe"
            src={previewUrl}
            title={title}
            sx={{ width: '100%', height: '70vh', border: 0, display: 'block' }}
          />
        ) : (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Description sx={{ fontSize: 48, color: '#94A3B8', mb: 2 }} />
            <Typography fontWeight={600} gutterBottom>
              Preview not supported for this file type
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Download the file to open it on your device.
            </Typography>
            <Button variant="contained" startIcon={<Download />} onClick={handleDownload}>
              Download file
            </Button>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #EEF2F6' }}>
        <Button onClick={handleDownload} startIcon={<Download />} sx={{ fontWeight: 600 }}>
          Download
        </Button>
        <Button onClick={onClose} variant="contained" sx={{ fontWeight: 700 }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  )
}
