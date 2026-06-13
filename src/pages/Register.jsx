import React, { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  Link,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from '@mui/material'
import {
  ArrowBack,
  ArrowForward,
  Business,
  Person,
  PhotoCamera,
  Security,
  CheckCircle,
} from '@mui/icons-material'
import FormTextField from '../components/FormTextField'
import FormSelect from '../components/FormSelect'
import AuthLayout from '../components/layout/AuthLayout'
import { AuthFormTitle, authAlertSx } from '../components/layout/AuthFormShell'
import { clientPortalAPI } from '../services/clientPortalApi'
import { toastSuccess, toastError } from '../utils/toast'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { BRAND_ORANGE, PAGE_HEADER_GRADIENT } from '../constants/brand'

const STEPS = ['Personal', 'Business', 'Security']

const consignmentTypes = [
  { value: 'import', label: 'Import' },
  { value: 'export', label: 'Export' },
  { value: 're_export', label: 'Re-export' },
  { value: 'transit', label: 'Transit' },
  { value: 'warehousing', label: 'Warehousing' },
  { value: 'other', label: 'Other' },
]

const initialForm = {
  name: '',
  company_name: '',
  tin: '',
  nin: '',
  telephone: '',
  position: '',
  email: '',
  consignment_type: '',
  password: '',
  confirm_password: '',
  national_id_front: null,
  national_id_back: null,
}

const stepperSx = {
  mb: 3.5,
  '& .MuiStepLabel-label': {
    fontWeight: 600,
    fontSize: '0.8rem',
  },
  '& .MuiStepLabel-label.Mui-active': {
    fontWeight: 700,
    color: 'primary.main',
  },
  '& .MuiStepLabel-label.Mui-completed': {
    fontWeight: 600,
  },
  '& .MuiStepIcon-root': {
    color: '#E2E8F0',
    '&.Mui-active': {
      color: BRAND_ORANGE,
    },
    '&.Mui-completed': {
      color: '#01A3DA',
    },
  },
}

function SectionHeader({ icon: Icon, title }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1.25}
      sx={{
        mb: 2,
        pb: 1.25,
        borderBottom: '1px solid #F1F5F9',
      }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: PAGE_HEADER_GRADIENT,
        }}
      >
        <Icon sx={{ fontSize: 17, color: '#fff' }} />
      </Box>
      <Typography variant="subtitle1" fontWeight={700}>
        {title}
      </Typography>
    </Stack>
  )
}

export default function Register() {
  useDocumentTitle('Register')
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [fieldError, setFieldError] = useState('')
  const [formData, setFormData] = useState(initialForm)

  const update = (fields) => setFormData((prev) => ({ ...prev, ...fields }))

  const validateStep = (currentStep) => {
    if (currentStep === 0) {
      if (!formData.name || !formData.telephone || !formData.email) {
        return 'Please complete all required personal details'
      }
    }
    if (currentStep === 1) {
      if (!formData.company_name || !formData.tin || !formData.consignment_type) {
        return 'Please complete all required business details'
      }
    }
    if (currentStep === 2) {
      if (!formData.password || !formData.confirm_password) {
        return 'Please enter and confirm your password'
      }
      if (formData.password !== formData.confirm_password) {
        return 'Passwords do not match'
      }
      if (formData.password.length < 8) {
        return 'Password must be at least 8 characters'
      }
    }
    return ''
  }

  const handleNext = () => {
    const err = validateStep(step)
    if (err) {
      setFieldError(err)
      return
    }
    setFieldError('')
    setStep((s) => s + 1)
  }

  const handleBack = () => {
    setFieldError('')
    setStep((s) => s - 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validateStep(2)
    if (err) {
      setFieldError(err)
      return
    }

    setLoading(true)
    setFieldError('')
    try {
      const { confirm_password, national_id_front, national_id_back, ...registrationData } = formData

      const convertToBase64 = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.readAsDataURL(file)
          reader.onload = () => resolve(reader.result.split(',')[1])
          reader.onerror = reject
        })

      if (national_id_front) {
        registrationData.national_id_front = await convertToBase64(national_id_front)
      }
      if (national_id_back) {
        registrationData.national_id_back = await convertToBase64(national_id_back)
      }

      await clientPortalAPI.register(registrationData)
      toastSuccess('Registration submitted for approval')
      navigate('/login', {
        state: { message: 'Your account has been submitted for approval. You will be notified once activated.' },
      })
    } catch (error) {
      toastError(error.response?.data?.detail || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      wide
      headline="Join EPA Carriers"
      subheadline="Register your company for secure access to consignment tracking, compliance tools, and dedicated EPA Carriers support."
      footer={
        <Typography variant="body2" color="text.secondary">
          Already registered?{' '}
          <Link component={RouterLink} to="/login" fontWeight={600}>
            Sign in
          </Link>
        </Typography>
      }
    >
      <AuthFormTitle
        title="Create your account"
        subtitle="Complete the steps below. Your application will be reviewed by the EPA Carriers team."
      />

      <Stepper activeStep={step} alternativeLabel sx={stepperSx}>
        {STEPS.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {fieldError && (
        <Alert severity="error" sx={{ ...authAlertSx, mb: 2.5 }}>
          {fieldError}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        {step === 0 && (
          <Box>
            <SectionHeader icon={Person} title="Personal details" />
            <Grid container spacing={0}>
              <Grid item xs={12} sm={6}>
                <FormTextField
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => update({ name: e.target.value })}
                  required
                  autoFocus
                  disabled={loading}
                  variant="auth"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormTextField
                  label="Position"
                  value={formData.position}
                  onChange={(e) => update({ position: e.target.value })}
                  disabled={loading}
                  variant="auth"
                  placeholder="e.g. Import Manager"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormTextField
                  label="Telephone Number"
                  type="tel"
                  value={formData.telephone}
                  onChange={(e) => update({ telephone: e.target.value })}
                  required
                  placeholder="+256700000000"
                  helperText="Used to sign in"
                  disabled={loading}
                  variant="auth"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormTextField
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => update({ email: e.target.value })}
                  required
                  disabled={loading}
                  variant="auth"
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {step === 1 && (
          <Box>
            <SectionHeader icon={Business} title="Business details" />
            <FormTextField
              label="Company Name"
              value={formData.company_name}
              onChange={(e) => update({ company_name: e.target.value })}
              required
              autoFocus
              disabled={loading}
              variant="auth"
            />
            <Grid container spacing={0}>
              <Grid item xs={12} sm={6}>
                <FormTextField
                  label="TIN"
                  value={formData.tin}
                  onChange={(e) => update({ tin: e.target.value })}
                  required
                  helperText="Tax Identification Number"
                  disabled={loading}
                  variant="auth"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormTextField
                  label="NIN"
                  value={formData.nin}
                  onChange={(e) => update({ nin: e.target.value })}
                  helperText="Optional"
                  disabled={loading}
                  variant="auth"
                />
              </Grid>
            </Grid>
            <FormSelect
              label="Type of Consignment"
              value={formData.consignment_type}
              onChange={(e) => update({ consignment_type: e.target.value })}
              options={consignmentTypes}
              required
              disabled={loading}
              variant="auth"
            />
          </Box>
        )}

        {step === 2 && (
          <Box>
            <SectionHeader icon={Security} title="Security & verification" />
            <Grid container spacing={0}>
              <Grid item xs={12} sm={6}>
                <FormTextField
                  label="Password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => update({ password: e.target.value })}
                  required
                  helperText="Min. 8 characters"
                  disabled={loading}
                  autoFocus
                  variant="auth"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormTextField
                  label="Confirm Password"
                  type="password"
                  value={formData.confirm_password}
                  onChange={(e) => update({ confirm_password: e.target.value })}
                  required
                  disabled={loading}
                  variant="auth"
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 2.5, mb: 1 }}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                National ID photos{' '}
                <Typography component="span" variant="caption" color="text.secondary" fontWeight={500}>
                  (optional)
                </Typography>
              </Typography>
              <Grid container spacing={2}>
                {[
                  { key: 'national_id_front', label: 'ID Front' },
                  { key: 'national_id_back', label: 'ID Back' },
                ].map(({ key, label }) => (
                  <Grid item xs={12} sm={6} key={key}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      startIcon={<PhotoCamera />}
                      disabled={loading}
                      sx={{
                        py: 2,
                        borderRadius: 2.5,
                        borderStyle: formData[key] ? 'solid' : 'dashed',
                        borderColor: formData[key] ? 'success.main' : '#E2E8F0',
                        bgcolor: formData[key] ? '#F0FDF4' : '#F8FAFC',
                        fontWeight: 600,
                        '&:hover': {
                          bgcolor: formData[key] ? '#DCFCE7' : '#F1F5F9',
                          borderColor: formData[key] ? 'success.main' : 'primary.main',
                        },
                      }}
                    >
                      {formData[key] ? (
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <CheckCircle fontSize="small" color="success" />
                          <Typography variant="body2" noWrap sx={{ maxWidth: 140 }}>
                            {formData[key].name}
                          </Typography>
                        </Stack>
                      ) : (
                        label
                      )}
                      <input type="file" hidden accept="image/*" onChange={(e) => update({ [key]: e.target.files?.[0] || null })} />
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Alert severity="info" icon={<CheckCircle fontSize="inherit" />} sx={{ ...authAlertSx, mt: 2.5 }}>
              After submission, your account will be reviewed before you can sign in.
            </Alert>
          </Box>
        )}

        <Stack direction="row" spacing={2} sx={{ mt: 3.5, pt: 0.5 }}>
          {step > 0 && (
            <Button
              variant="outlined"
              onClick={handleBack}
              disabled={loading}
              startIcon={<ArrowBack />}
              sx={{ flex: 1, py: 1.35, fontWeight: 600, borderWidth: 1.5, '&:hover': { borderWidth: 1.5 } }}
            >
              Back
            </Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleNext}
              endIcon={<ArrowForward />}
              sx={{ flex: 1, py: 1.35, fontWeight: 700 }}
            >
              Continue
            </Button>
          ) : (
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              endIcon={!loading && <CheckCircle />}
              sx={{ flex: 1, py: 1.35, fontWeight: 700 }}
            >
              {loading ? <CircularProgress size={22} color="inherit" /> : 'Submit Application'}
            </Button>
          )}
        </Stack>
      </Box>
    </AuthLayout>
  )
}
