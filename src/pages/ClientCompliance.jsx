import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Button,
  Grid,
  Skeleton,
  Stack,
} from '@mui/material'
import {
  ShieldOutlined,
  Description,
  CheckCircle,
  PendingActions,
  LocalShipping,
} from '@mui/icons-material'
import RefetchIndicator from '../components/RefetchIndicator'
import { ErrorState, EmptyState } from '../components/PageState'
import { StatCard, StatGrid, ComplianceCard } from '../components/portal/portalUi'
import { complianceFromDocuments } from '../constants/compliance'
import useDocumentTitle from '../hooks/useDocumentTitle'
import {
  getQueryErrorMessage,
  useComplianceQueries,
  useShipmentsQuery,
} from '../hooks/usePortalQueries'

export default function ClientCompliance() {
  useDocumentTitle('Compliance')
  const navigate = useNavigate()
  const {
    data: shipments = [],
    isLoading: shipmentsLoading,
    isFetching: shipmentsFetching,
    error: shipmentsError,
    refetch,
  } = useShipmentsQuery()

  const complianceQueries = useComplianceQueries(shipments)
  const complianceFetching = complianceQueries.some((q) => q.isFetching && !q.isLoading)

  const complianceByShipment = useMemo(() => {
    const map = {}
    shipments.forEach((s, index) => {
      if (complianceQueries[index]?.data) {
        map[s.id] = complianceQueries[index].data
      }
    })
    return map
  }, [shipments, complianceQueries])

  const stats = useMemo(() => {
    let complete = 0
    let totalFiles = 0
    let inProgress = 0

    shipments.forEach((s) => {
      const c = complianceByShipment[s.id]
      if (!c) return
      totalFiles += c.totalFiles
      if (c.progress === 100) complete += 1
      else if (c.uploadedRequired > 0) inProgress += 1
    })

    return { shipments: shipments.length, complete, inProgress, totalFiles }
  }, [shipments, complianceByShipment])

  const initialLoading = shipmentsLoading && shipments.length === 0
  const complianceInitialLoading =
    shipments.length > 0 &&
    complianceQueries.some((q) => q.isLoading && !q.data) &&
    Object.keys(complianceByShipment).length === 0

  if (shipmentsError && shipments.length === 0) {
    return (
      <ErrorState
        message={getQueryErrorMessage(shipmentsError, 'Could not load compliance data')}
        onRetry={refetch}
      />
    )
  }

  return (
    <Box>
      <RefetchIndicator show={(shipmentsFetching && !shipmentsLoading) || complianceFetching} />

      {shipments.length > 0 && (
        <StatGrid>
          <Grid item xs={6} sm={3}>
            <StatCard label="Shipments" value={stats.shipments} icon={LocalShipping} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard label="Fully compliant" value={stats.complete} icon={CheckCircle} accent="success" />
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard label="In progress" value={stats.inProgress} icon={PendingActions} accent="warning" />
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard label="Files uploaded" value={stats.totalFiles} icon={Description} accent="primary" />
          </Grid>
        </StatGrid>
      )}

      {initialLoading || complianceInitialLoading ? (
        <Stack spacing={2}>
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} variant="rounded" height={200} sx={{ borderRadius: 2.5 }} />
          ))}
        </Stack>
      ) : shipments.length === 0 ? (
        <EmptyState
          icon={ShieldOutlined}
          title="No shipments for compliance"
          description="When you have active consignments, document requirements will appear here."
          action={
            <Button variant="contained" onClick={() => navigate('/consignments')}>
              View Consignments
            </Button>
          }
        />
      ) : (
        <Stack spacing={2}>
          {shipments.map((s, index) => {
            const query = complianceQueries[index]
            const compliance = complianceByShipment[s.id]

            if (query?.isLoading && !compliance) {
              return (
                <Skeleton key={s.id} variant="rounded" height={200} sx={{ borderRadius: 2.5 }} />
              )
            }

            return (
              <ComplianceCard
                key={s.id}
                shipment={s}
                compliance={compliance || complianceFromDocuments([])}
                onManage={() => navigate(`/shipments/${s.id}?tab=documents`)}
              />
            )
          })}
        </Stack>
      )}
    </Box>
  )
}
