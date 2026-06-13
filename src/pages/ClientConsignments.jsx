import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Button,
  Grid,
  InputAdornment,
} from '@mui/material'
import {
  Search,
  LocalShippingOutlined,
  CheckCircle,
  Schedule,
  TrendingUp,
} from '@mui/icons-material'
import FormTextField from '../components/FormTextField'
import RefetchIndicator from '../components/RefetchIndicator'
import { LoadingState, ErrorState, EmptyState } from '../components/PageState'
import {
  StatCard,
  StatGrid,
  SectionCard,
  ConsignmentCard,
  statusChipColor,
} from '../components/portal/portalUi'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getQueryErrorMessage, useShipmentsQuery } from '../hooks/usePortalQueries'

export default function ClientConsignments() {
  useDocumentTitle('Consignments')
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const { data: shipments = [], isLoading, isFetching, error, refetch } = useShipmentsQuery()

  const filtered = useMemo(
    () =>
      shipments.filter(
        (s) =>
          !search ||
          s.shipment_number?.toLowerCase().includes(search.toLowerCase()) ||
          s.origin?.toLowerCase().includes(search.toLowerCase()) ||
          s.destination?.toLowerCase().includes(search.toLowerCase())
      ),
    [shipments, search]
  )

  const stats = useMemo(() => {
    const active = shipments.filter((s) => {
      const st = (s.status || '').toLowerCase()
      return st.includes('transit') || st.includes('progress') || st.includes('active')
    }).length
    const pending = shipments.filter((s) => {
      const st = (s.status || '').toLowerCase()
      return !st || st.includes('pending') || st.includes('wait')
    }).length
    const delivered = shipments.filter((s) => (s.status || '').toLowerCase().includes('deliver')).length
    return { total: shipments.length, active, pending, delivered }
  }, [shipments])

  if (isLoading && shipments.length === 0) {
    return <LoadingState message="Loading consignments..." />
  }

  if (error && shipments.length === 0) {
    return (
      <ErrorState
        message={getQueryErrorMessage(error, 'Could not load consignments')}
        onRetry={refetch}
      />
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Box>
        <RefetchIndicator show={isFetching && !isLoading} />

        <StatGrid>
          <Grid item xs={6} md={3}>
            <StatCard label="Total shipments" value={stats.total} icon={LocalShippingOutlined} />
          </Grid>
          <Grid item xs={6} md={3}>
            <StatCard label="In transit" value={stats.active} icon={TrendingUp} accent="primary" />
          </Grid>
          <Grid item xs={6} md={3}>
            <StatCard label="Pending" value={stats.pending} icon={Schedule} accent="warning" />
          </Grid>
          <Grid item xs={6} md={3}>
            <StatCard label="Delivered" value={stats.delivered} icon={CheckCircle} accent="success" />
          </Grid>
        </StatGrid>

        <SectionCard
          title="Search consignments"
          subtitle={`Showing ${filtered.length} of ${shipments.length}`}
          contentSx={{ py: 2 }}
        >
          <FormTextField
            label="Search"
            placeholder="Shipment ID, origin, or destination..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            margin="none"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search color="action" />
                </InputAdornment>
              ),
            }}
          />
        </SectionCard>

        {filtered.length === 0 ? (
          <EmptyState
            icon={LocalShippingOutlined}
            title={search ? 'No matching consignments' : 'No consignments yet'}
            description={
              search
                ? 'Try a different search term or clear the filter.'
                : 'Your active shipments will appear here once assigned by the EPA Carriers team.'
            }
            action={
              !search && (
                <Button variant="contained" onClick={() => navigate('/support')}>
                  Contact Support
                </Button>
              )
            }
          />
        ) : (
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <Grid container spacing={2}>
              {filtered.map((s) => (
                <Grid item xs={12} md={6} key={s.id} component={motion.div} variants={itemVariants}>
                  <ConsignmentCard
                    shipment={s}
                    statusChipColor={statusChipColor}
                    onClick={() => navigate(`/shipments/${s.id}`)}
                  />
                </Grid>
              ))}
            </Grid>
          </motion.div>
        )}
      </Box>
    </motion.div>
  )
}
