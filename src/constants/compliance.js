/** Required document types for customs compliance — matches backend DocumentTypeEnum list */
export const REQUIRED_DOCUMENT_TYPES = [
  't1_document',
  'certificate_of_origin',
  'bill_of_lading',
  'packing_list',
  'invoice',
  'pvoc',
  'proof_of_payment',
  'im8',
]

export function complianceFromDocuments(docs = []) {
  const uploadedTypes = new Set(docs.map((d) => d.document_type))
  const uploadedRequired = REQUIRED_DOCUMENT_TYPES.filter((t) => uploadedTypes.has(t)).length
  const missingRequired = REQUIRED_DOCUMENT_TYPES.length - uploadedRequired
  const progress = Math.round((uploadedRequired / REQUIRED_DOCUMENT_TYPES.length) * 100)

  return {
    uploadedRequired,
    missingRequired,
    requiredTotal: REQUIRED_DOCUMENT_TYPES.length,
    totalFiles: docs.length,
    progress,
    missingTypes: REQUIRED_DOCUMENT_TYPES.filter((t) => !uploadedTypes.has(t)),
  }
}

export function complianceFromSummary(summary) {
  if (!summary) return complianceFromDocuments([])

  const uploadedRequired = summary.uploaded_documents ?? 0
  const missingRequired = summary.missing_documents ?? 0
  const requiredTotal = uploadedRequired + missingRequired || REQUIRED_DOCUMENT_TYPES.length
  const progress = requiredTotal
    ? Math.round((uploadedRequired / requiredTotal) * 100)
    : 0

  return {
    uploadedRequired,
    missingRequired,
    requiredTotal,
    totalFiles: summary.total_documents ?? 0,
    progress,
    missingTypes: summary.missing_types || [],
  }
}
