import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query'
import { clientPortalAPI } from '../services/clientPortalApi'
import { queryKeys } from '../lib/queryKeys'
import {
  complianceFromDocuments,
  complianceFromSummary,
} from '../constants/compliance'

const SHIPMENT_LIST_PARAMS = { limit: 100 }
const NOTIFICATION_LIST_PARAMS = { limit: 100 }

function normalizeList(data) {
  return data?.items ?? data ?? []
}

async function fetchShipmentCompliance(shipmentId) {
  try {
    const summary = await clientPortalAPI.getShipmentComplianceSummary(shipmentId)
    return complianceFromSummary(summary)
  } catch {
    const docs = await clientPortalAPI.getShipmentDocuments(shipmentId).catch(() => [])
    const items = normalizeList(docs)
    return complianceFromDocuments(items)
  }
}

export function useShipmentsQuery() {
  return useQuery({
    queryKey: queryKeys.shipments(SHIPMENT_LIST_PARAMS),
    queryFn: () =>
      clientPortalAPI.listShipments(SHIPMENT_LIST_PARAMS).then(normalizeList),
  })
}

export function useShipmentQuery(shipmentId) {
  return useQuery({
    queryKey: queryKeys.shipment(shipmentId),
    queryFn: () => clientPortalAPI.getShipment(shipmentId),
    enabled: Boolean(shipmentId),
  })
}

export function useShipmentDocumentsQuery(shipmentId) {
  return useQuery({
    queryKey: queryKeys.shipmentDocuments(shipmentId),
    queryFn: () =>
      clientPortalAPI.getShipmentDocuments(shipmentId).then(normalizeList).catch(() => []),
    enabled: Boolean(shipmentId),
  })
}

export function useShipmentCommentsQuery(shipmentId) {
  return useQuery({
    queryKey: queryKeys.shipmentComments(shipmentId),
    queryFn: () =>
      clientPortalAPI.getComments(shipmentId).then(normalizeList).catch(() => []),
    enabled: Boolean(shipmentId),
  })
}

export function useShipmentClearanceQuery(shipmentId) {
  return useQuery({
    queryKey: queryKeys.shipmentClearance(shipmentId),
    queryFn: () =>
      clientPortalAPI.getClearanceHistory(shipmentId).then(normalizeList).catch(() => []),
    enabled: Boolean(shipmentId),
  })
}

export function useShipmentComplianceQuery(shipmentId) {
  return useQuery({
    queryKey: queryKeys.shipmentCompliance(shipmentId),
    queryFn: () => fetchShipmentCompliance(shipmentId),
    enabled: Boolean(shipmentId),
  })
}

export function useComplianceQueries(shipments = []) {
  return useQueries({
    queries: shipments.map((s) => ({
      queryKey: queryKeys.shipmentCompliance(s.id),
      queryFn: () => fetchShipmentCompliance(s.id),
      enabled: Boolean(s.id),
    })),
  })
}

export function useNotificationsQuery() {
  return useQuery({
    queryKey: queryKeys.notifications(NOTIFICATION_LIST_PARAMS),
    queryFn: () =>
      clientPortalAPI.listNotifications(NOTIFICATION_LIST_PARAMS).then(normalizeList),
  })
}

export function useUnreadCountQuery() {
  return useQuery({
    queryKey: queryKeys.unreadCount,
    queryFn: () =>
      clientPortalAPI.getUnreadCount().then((data) => data?.count ?? data ?? 0),
    staleTime: 30 * 1000,
  })
}

export function useSupportMessagesQuery() {
  return useQuery({
    queryKey: queryKeys.supportMessages,
    queryFn: () => clientPortalAPI.getSupportMessages().then(normalizeList),
  })
}

export function useNotificationMutations() {
  const queryClient = useQueryClient()
  const listKey = queryKeys.notifications(NOTIFICATION_LIST_PARAMS)

  const markRead = useMutation({
    mutationFn: (id) => clientPortalAPI.markNotificationRead(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: listKey })
      const previous = queryClient.getQueryData(listKey)
      queryClient.setQueryData(listKey, (old = []) =>
        old.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      )
      queryClient.setQueryData(queryKeys.unreadCount, (old = 0) => Math.max(0, old - 1))
      return { previous }
    },
    onError: (_err, _id, context) => {
      if (context?.previous) queryClient.setQueryData(listKey, context.previous)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })

  const markAllRead = useMutation({
    mutationFn: () => clientPortalAPI.markAllNotificationsRead(),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: listKey })
      const previous = queryClient.getQueryData(listKey)
      queryClient.setQueryData(listKey, (old = []) => old.map((n) => ({ ...n, is_read: true })))
      queryClient.setQueryData(queryKeys.unreadCount, 0)
      return { previous }
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(listKey, context.previous)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })

  return { markRead, markAllRead }
}

export function useSupportMessageMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload) => clientPortalAPI.sendSupportMessage(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.supportMessages })
    },
  })
}

export function useInvalidateShipment(shipmentId) {
  const queryClient = useQueryClient()

  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.shipment(shipmentId) })
    queryClient.invalidateQueries({ queryKey: queryKeys.shipmentDocuments(shipmentId) })
    queryClient.invalidateQueries({ queryKey: queryKeys.shipmentComments(shipmentId) })
    queryClient.invalidateQueries({ queryKey: queryKeys.shipmentClearance(shipmentId) })
    queryClient.invalidateQueries({ queryKey: queryKeys.shipmentCompliance(shipmentId) })
    queryClient.invalidateQueries({ queryKey: queryKeys.shipments(SHIPMENT_LIST_PARAMS) })
  }
}

export function getQueryErrorMessage(error, fallback) {
  return error?.response?.data?.detail || error?.message || fallback
}
