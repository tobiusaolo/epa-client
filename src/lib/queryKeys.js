export const queryKeys = {
  shipments: (params = {}) => ['shipments', params],
  shipment: (id) => ['shipment', id],
  shipmentDocuments: (id) => ['shipment', id, 'documents'],
  shipmentComments: (id) => ['shipment', id, 'comments'],
  shipmentClearance: (id) => ['shipment', id, 'clearance-history'],
  shipmentCompliance: (id) => ['shipment', id, 'compliance-summary'],
  notifications: (params = {}) => ['notifications', params],
  unreadCount: ['notifications', 'unread-count'],
  supportMessages: ['support', 'messages'],
}
