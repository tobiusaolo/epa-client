import React from 'react'
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import { Close, CloudUploadOutlined, EditOutlined, InsertDriveFileOutlined } from '@mui/icons-material'
import FormTextField from '../FormTextField'
import FormSelect from '../FormSelect'

export default function UploadDocumentDialog({
  open,
  onClose,
  upload,
  onUploadChange,
  onSubmit,
  uploading,
  docTypes,
  mode = 'create',
}) {
  const isUpdate = mode === 'update'
  const hasFile = Boolean(upload.file)
  const canSubmit = isUpdate
    ? upload.document_type && upload.title?.trim()
    : upload.document_type && upload.file

  const handleClose = () => {
    if (uploading) return
    onClose()
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          border: '1px solid #E2E8F0',
          boxShadow: '0 24px 48px rgba(15, 23, 42, 0.12)',
        },
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2.5,
          borderBottom: '1px solid #EEF2F6',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              bgcolor: '#E6F5FC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {isUpdate ? (
              <EditOutlined sx={{ color: '#E06810', fontSize: 24 }} />
            ) : (
              <CloudUploadOutlined sx={{ color: '#E06810', fontSize: 24 }} />
            )}
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={800} lineHeight={1.2}>
              {isUpdate ? 'Update document' : 'Upload document'}
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.25}>
              {isUpdate
                ? 'Change details or replace the file for this document'
                : 'Add a compliance file to this consignment'}
            </Typography>
          </Box>
        </Stack>
        <IconButton
          onClick={handleClose}
          disabled={uploading}
          aria-label="Close dialog"
          sx={{ color: 'text.secondary', mt: -0.5, mr: -0.5 }}
        >
          <Close />
        </IconButton>
      </Box>

      <DialogContent sx={{ px: 3, py: 3 }}>
        <Stack spacing={2.5}>
          <FormSelect
            label="Document type"
            value={upload.document_type}
            onChange={(e) => onUploadChange({ ...upload, document_type: e.target.value })}
            options={docTypes}
            required
            margin="none"
          />

          <FormTextField
            label="Title"
            placeholder="e.g. Commercial invoice — March batch"
            value={upload.title}
            onChange={(e) => onUploadChange({ ...upload, title: e.target.value })}
            required
            margin="none"
          />

          <Box>
            <Typography variant="body2" fontWeight={600} mb={1}>
              {isUpdate ? 'Replace file (optional)' : 'File'}
            </Typography>
            {isUpdate && upload.existingFileName && !hasFile && (
              <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                Current file: {upload.existingFileName}
              </Typography>
            )}
            <Box
              component="label"
              sx={{
                display: 'block',
                border: '2px dashed',
                borderColor: hasFile ? '#F58220' : '#E2E8F0',
                borderRadius: 2.5,
                p: 3,
                textAlign: 'center',
                bgcolor: hasFile ? '#F0F9FD' : '#FAFBFC',
                cursor: 'pointer',
                transition: 'border-color 0.2s, background-color 0.2s',
                '&:hover': {
                  borderColor: '#F58220',
                  bgcolor: '#F0F9FD',
                },
              }}
            >
              <input
                type="file"
                hidden
                accept=".pdf,image/*"
                onChange={(e) => onUploadChange({ ...upload, file: e.target.files?.[0] || null })}
              />
              {hasFile ? (
                <Stack alignItems="center" spacing={1}>
                  <InsertDriveFileOutlined sx={{ fontSize: 36, color: '#E06810' }} />
                  <Typography variant="body2" fontWeight={700} color="text.primary">
                    {upload.file.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {(upload.file.size / 1024).toFixed(1)} KB · Click to replace
                  </Typography>
                </Stack>
              ) : (
                <Stack alignItems="center" spacing={1}>
                  <CloudUploadOutlined sx={{ fontSize: 36, color: '#94A3B8' }} />
                  <Typography variant="body2" fontWeight={600} color="text.primary">
                    {isUpdate ? 'Click to choose a new file' : 'Click to browse files'}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    PDF or image · Max recommended 10 MB
                  </Typography>
                </Stack>
              )}
            </Box>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          borderTop: '1px solid #EEF2F6',
          gap: 1,
        }}
      >
        <Button
          onClick={handleClose}
          disabled={uploading}
          variant="outlined"
          sx={{ fontWeight: 600, px: 2.5 }}
        >
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          disabled={uploading || !canSubmit}
          variant="contained"
          startIcon={uploading ? null : isUpdate ? <EditOutlined /> : <CloudUploadOutlined />}
          sx={{ fontWeight: 700, px: 2.5, minWidth: 140 }}
        >
          {uploading ? (
            <CircularProgress size={22} color="inherit" />
          ) : isUpdate ? (
            'Save changes'
          ) : (
            'Upload'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
