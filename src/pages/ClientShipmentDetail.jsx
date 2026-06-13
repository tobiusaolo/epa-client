import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom'
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Link,
  Stack,
  Tab,
  Tabs,
  Typography,
} from '@mui/material'
import {
  ArrowBack,
  Upload,
  Description,
  Add,
  ImageOutlined,
  PictureAsPdfOutlined,
  ChatBubbleOutline,
  Timeline,
  CheckCircle,
  HourglassTop,
  RemoveCircleOutline,
  LocalShipping,
  Gavel,
  FactCheck,
} from '@mui/icons-material'
import { format } from 'date-fns'
import { clientPortalAPI } from '../services/clientPortalApi'
import PageHeader from '../components/PageHeader'
import FormTextField from '../components/FormTextField'
import RefetchIndicator from '../components/RefetchIndicator'
import { LoadingState, ErrorState, EmptyState } from '../components/PageState'
import { SectionCard, DetailRowCard, MessageBubble } from '../components/portal/portalUi'
import UploadDocumentDialog from '../components/portal/UploadDocumentDialog'
import DocumentActionsMenu from '../components/portal/DocumentActionsMenu'
import DocumentPreviewDialog from '../components/portal/DocumentPreviewDialog'
import ConfirmDialog from '../components/portal/ConfirmDialog'
import { toastSuccess, toastError } from '../utils/toast'
import useDocumentTitle from '../hooks/useDocumentTitle'
import {
  getQueryErrorMessage,
  useInvalidateShipment,
  useShipmentClearanceQuery,
  useShipmentCommentsQuery,
  useShipmentDocumentsQuery,
  useShipmentQuery,
} from '../hooks/usePortalQueries'

const DOC_TYPES = [
  { value: 't1_document', label: 'T1 Document' },
  { value: 'certificate_of_origin', label: 'Certificate of Origin' },
  { value: 'bill_of_lading', label: 'Bill of Lading' },
  { value: 'packing_list', label: 'Packing List' },
  { value: 'invoice', label: 'Invoice' },
  { value: 'pvoc', label: 'PVOC' },
  { value: 'proof_of_payment', label: 'Proof of Payment' },
  { value: 'im8', label: 'IM8' },
  { value: 'other', label: 'Other' },
]

function docTypeLabel(value) {
  return DOC_TYPES.find((t) => t.value === value)?.label || value
}

function docRowIcon(mimeType = '') {
  if (mimeType.startsWith('image/')) return ImageOutlined
  if (mimeType === 'application/pdf' || mimeType.endsWith('/pdf')) return PictureAsPdfOutlined
  return Description
}

function clearanceRowMeta(entry) {
  const name = (entry.clearance_activity_name || entry.activity_name || entry.status || '').toLowerCase()
  const status = (entry.status || '').toLowerCase()

  if (status === 'completed') return { icon: CheckCircle, accent: 'success' }
  if (status === 'skipped') return { icon: RemoveCircleOutline, accent: 'neutral' }
  if (name.includes('release') || name.includes('deliver')) return { icon: LocalShipping, accent: 'primary' }
  if (name.includes('customs') || name.includes('clearance')) return { icon: Gavel, accent: 'primary' }
  if (name.includes('inspect') || name.includes('examin')) return { icon: FactCheck, accent: 'warning' }
  if (name.includes('document') || name.includes('paper')) return { icon: Description, accent: 'primary' }
  if (status === 'in_progress') return { icon: HourglassTop, accent: 'warning' }
  return { icon: Timeline, accent: 'primary' }
}

function tabIndexFromParam(param) {
  if (param === 'documents') return 0
  if (param === 'feedback') return 1
  if (param === 'clearance') return 2
  return 0
}

export default function ClientShipmentDetail() {
  const { shipmentId } = useParams()
  const [searchParams] = useSearchParams()
  const [tab, setTab] = useState(() => tabIndexFromParam(searchParams.get('tab')))
  const [upload, setUpload] = useState({ document_type: '', title: '', file: null })
  const [comment, setComment] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [uploadMode, setUploadMode] = useState('create')
  const [editingDoc, setEditingDoc] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [actionLoadingId, setActionLoadingId] = useState(null)
  const [previewDoc, setPreviewDoc] = useState(null)
  const [previewOpen, setPreviewOpen] = useState(false)

  const invalidateShipment = useInvalidateShipment(shipmentId)
  const shipmentQuery = useShipmentQuery(shipmentId)
  const documentsQuery = useShipmentDocumentsQuery(shipmentId)
  const commentsQuery = useShipmentCommentsQuery(shipmentId)
  const historyQuery = useShipmentClearanceQuery(shipmentId)

  const shipment = shipmentQuery.data
  const documents = documentsQuery.data ?? []
  const comments = commentsQuery.data ?? []
  const history = historyQuery.data ?? []

  const isLoading = shipmentQuery.isLoading && !shipment

  const isFetching =
    shipmentQuery.isFetching ||
    documentsQuery.isFetching ||
    commentsQuery.isFetching ||
    historyQuery.isFetching

  const error = shipmentQuery.error

  useDocumentTitle(shipment?.shipment_number ? `Shipment ${shipment.shipment_number}` : 'Shipment')

  useEffect(() => {
    setTab(tabIndexFromParam(searchParams.get('tab')))
  }, [searchParams])

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result.split(',')[1])
      reader.onerror = reject
      reader.readAsDataURL(file)
    })

  const resetUpload = () =>
    setUpload({ document_type: '', title: '', file: null, existingFileName: '' })

  const handleCloseUpload = () => {
    setUploadOpen(false)
    setUploadMode('create')
    setEditingDoc(null)
    resetUpload()
  }

  const openCreateUpload = () => {
    setUploadMode('create')
    setEditingDoc(null)
    resetUpload()
    setUploadOpen(true)
  }

  const openUpdateUpload = (doc) => {
    setUploadMode('update')
    setEditingDoc(doc)
    setUpload({
      document_type: doc.document_type || '',
      title: doc.title || docTypeLabel(doc.document_type) || '',
      file: null,
      existingFileName: doc.file_name || doc.title || docTypeLabel(doc.document_type),
    })
    setUploadOpen(true)
  }

  const buildDocumentPayload = async (fileOverride = null) => {
    const selectedFile = fileOverride || upload.file
    if (selectedFile) {
      const file_data = await fileToBase64(selectedFile)
      return {
        document_type: upload.document_type,
        title: upload.title.trim(),
        file_data,
        file_name: selectedFile.name,
        file_size: selectedFile.size,
        mime_type: selectedFile.type,
        shipment_id: Number(shipmentId),
      }
    }

    if (editingDoc) {
      const existing = await clientPortalAPI.viewDocument(editingDoc.id)
      return {
        document_type: upload.document_type,
        title: upload.title.trim(),
        file_data: existing.file_data,
        file_name: existing.file_name,
        file_size: existing.file_size,
        mime_type: existing.mime_type,
        shipment_id: Number(shipmentId),
      }
    }

    return null
  }

  const handleUpload = async () => {
    if (!upload.document_type || !upload.file) {
      toastError('Select document type and file')
      return
    }
    setUploading(true)
    try {
      const payload = await buildDocumentPayload()
      await clientPortalAPI.uploadDocument(payload, shipmentId)
      toastSuccess('Document uploaded successfully')
      handleCloseUpload()
      invalidateShipment()
    } catch (e) {
      toastError(e.response?.data?.detail || 'Could not upload document')
    } finally {
      setUploading(false)
    }
  }

  const handleUpdate = async () => {
    if (!editingDoc || !upload.document_type || !upload.title?.trim()) {
      toastError('Document type and title are required')
      return
    }
    setUploading(true)
    try {
      const payload = await buildDocumentPayload()
      await clientPortalAPI.updateDocument(editingDoc.id, payload)
      toastSuccess('Document updated successfully')
      handleCloseUpload()
      invalidateShipment()
    } catch (e) {
      toastError(e.response?.data?.detail || 'Could not update document')
    } finally {
      setUploading(false)
    }
  }

  const viewDocument = async (docId) => {
    setActionLoadingId(docId)
    try {
      const data = await clientPortalAPI.viewDocument(docId)
      if (!data?.file_data) {
        toastError('Preview not available for this document')
        return
      }
      setPreviewDoc(data)
      setPreviewOpen(true)
    } catch (e) {
      toastError(e.response?.data?.detail || 'Could not open document')
    } finally {
      setActionLoadingId(null)
    }
  }

  const handleDeleteDocument = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await clientPortalAPI.deleteDocument(deleteTarget.id)
      toastSuccess('Document deleted')
      setDeleteTarget(null)
      invalidateShipment()
    } catch (e) {
      toastError(e.response?.data?.detail || 'Could not delete document')
    } finally {
      setDeleting(false)
    }
  }

  const postComment = async () => {
    if (!comment.trim()) return
    try {
      await clientPortalAPI.postComment(shipmentId, comment.trim())
      setComment('')
      invalidateShipment()
      toastSuccess('Feedback posted')
    } catch {
      toastError('Could not post feedback')
    }
  }

  if (isLoading) return <LoadingState message="Loading shipment..." />

  if (error || !shipment) {
    return (
      <Box>
        <Button component={RouterLink} to="/consignments" startIcon={<ArrowBack />} sx={{ mb: 2 }}>
          Back to consignments
        </Button>
        <ErrorState
          title="Shipment not found"
          message={getQueryErrorMessage(error, 'Could not load shipment details')}
          onRetry={() => invalidateShipment()}
        />
      </Box>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Box>
        <RefetchIndicator show={isFetching && !isLoading} />

        <Breadcrumbs sx={{ mb: 2 }}>
          <Link component={RouterLink} to="/consignments" underline="hover" color="inherit">
            Consignments
          </Link>
          <Typography color="text.primary" fontWeight={600}>
            {shipment.shipment_number}
          </Typography>
        </Breadcrumbs>

        <PageHeader
          overline="CONSIGNMENT"
          title={shipment.shipment_number}
          subtitle={`${shipment.origin || '—'} → ${shipment.destination || '—'}`}
          action={
            <Chip label={shipment.status || 'Pending'} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }} />
          }
        />

        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ mb: 3 }}
          aria-label="Shipment sections"
        >
          <Tab label="Documents" icon={<Description />} iconPosition="start" />
          <Tab label="Feedback" icon={<ChatBubbleOutline />} iconPosition="start" />
          <Tab label="Clearance Log" icon={<Timeline />} iconPosition="start" />
        </Tabs>

        <AnimatePresence mode="wait">
          {tab === 0 && (
            <motion.div key="tab0" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.3 }}>
              <Stack spacing={3}>
                {documents.length === 0 ? (
                  <EmptyState
                    icon={Description}
                    title="No documents uploaded"
                    description="Upload compliance documents required for customs clearance on this consignment."
                    action={
                      <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={openCreateUpload}
                        sx={{ fontWeight: 700 }}
                      >
                        Upload Document
                      </Button>
                    }
                  />
                ) : (
                  <SectionCard
                    title="Uploaded documents"
                    subtitle={`${documents.length} file${documents.length !== 1 ? 's' : ''}`}
                    action={
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<Upload />}
                        onClick={openCreateUpload}
                        sx={{ fontWeight: 700 }}
                      >
                        Upload
                      </Button>
                    }
                    contentSx={{ py: 1.5 }}
                  >
                    {documents.map((d) => (
                      <DetailRowCard
                        key={d.id}
                        icon={docRowIcon(d.mime_type || '')}
                        primary={d.title || docTypeLabel(d.document_type)}
                        secondary={[
                          docTypeLabel(d.document_type),
                          d.uploaded_at || d.created_at
                            ? format(new Date(d.uploaded_at || d.created_at), 'PP')
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                        action={
                          <DocumentActionsMenu
                            disabled={actionLoadingId === d.id}
                            onView={() => viewDocument(d.id)}
                            onUpdate={() => openUpdateUpload(d)}
                            onDelete={() => setDeleteTarget(d)}
                          />
                        }
                      />
                    ))}
                  </SectionCard>
                )}

                <UploadDocumentDialog
                  open={uploadOpen}
                  onClose={handleCloseUpload}
                  upload={upload}
                  onUploadChange={setUpload}
                  onSubmit={uploadMode === 'update' ? handleUpdate : handleUpload}
                  uploading={uploading}
                  docTypes={DOC_TYPES}
                  mode={uploadMode}
                />

                <ConfirmDialog
                  open={Boolean(deleteTarget)}
                  title="Delete document?"
                  message={`This will remove "${deleteTarget?.title || docTypeLabel(deleteTarget?.document_type)}" from this consignment. This action cannot be undone.`}
                  confirmLabel="Delete"
                  loading={deleting}
                  destructive
                  onClose={() => !deleting && setDeleteTarget(null)}
                  onConfirm={handleDeleteDocument}
                />

                <DocumentPreviewDialog
                  open={previewOpen}
                  document={previewDoc}
                  onClose={() => {
                    setPreviewOpen(false)
                    setPreviewDoc(null)
                  }}
                />
              </Stack>
            </motion.div>
          )}

          {tab === 1 && (
            <motion.div key="tab1" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.3 }}>
              <Stack spacing={2}>
                {comments.length === 0 ? (
                  <EmptyState title="No feedback yet" description="Share updates or questions about this consignment." />
                ) : (
                  <SectionCard title="Feedback thread" contentSx={{ py: 2 }}>
                    <Stack spacing={2}>
                      {comments.map((c) => (
                        <MessageBubble
                          key={c.id}
                          isClient={!c.author_name || c.author_name === 'You'}
                          message={c.content}
                          time={
                            c.author_name
                              ? `${c.author_name}${c.created_at ? ` · ${format(new Date(c.created_at), 'PPp')}` : ''}`
                              : c.created_at
                                ? format(new Date(c.created_at), 'PPp')
                                : ''
                          }
                        />
                      ))}
                    </Stack>
                  </SectionCard>
                )}
                <SectionCard title="Post feedback" subtitle="Share updates or questions about this consignment">
                  <Stack spacing={2}>
                    <FormTextField multiline rows={3} label="Your feedback" placeholder="Write feedback..." value={comment} onChange={(e) => setComment(e.target.value)} margin="none" />
                    <Button variant="contained" onClick={postComment} sx={{ alignSelf: 'flex-start', fontWeight: 700 }}>
                      Post Feedback
                    </Button>
                  </Stack>
                </SectionCard>
              </Stack>
            </motion.div>
          )}

          {tab === 2 && (
            <motion.div key="tab2" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.3 }}>
              {history.length === 0 ? (
                <EmptyState icon={Timeline} title="No clearance activity" description="Clearance updates will appear here as your shipment progresses." />
              ) : (
                <SectionCard title="Clearance timeline" subtitle={`${history.length} event${history.length !== 1 ? 's' : ''}`} contentSx={{ py: 1.5 }}>
                  {history.map((h, i) => {
                    const { icon, accent } = clearanceRowMeta(h)
                    const label = h.clearance_activity_name || h.activity_name || h.status
                    const when = h.completed_at || h.created_at
                    const secondary = [
                      h.status ? h.status.replace(/_/g, ' ') : null,
                      when ? format(new Date(when), 'PPp') : h.notes || null,
                    ]
                      .filter(Boolean)
                      .join(' · ')

                    return (
                      <DetailRowCard
                        key={h.id ?? i}
                        icon={icon}
                        iconAccent={accent}
                        primary={label}
                        secondary={secondary}
                      />
                    )
                  })}
                </SectionCard>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </motion.div>
  )
}
