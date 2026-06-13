import React from 'react'
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Box,
} from '@mui/material'

const FormSelect = ({
  label,
  value,
  onChange,
  options = [],
  error,
  helperText,
  required = false,
  fullWidth = true,
  margin = 'normal',
  disabled = false,
  multiple = false,
  renderValue,
  variant = 'default',
  sx = {},
  ...props
}) => {
  return (
    <Box sx={{ mb: margin === 'normal' ? 2 : 0, ...sx }}>
      <FormControl
        fullWidth={fullWidth}
        required={required}
        error={!!error}
        disabled={disabled}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: variant === 'auth' ? 2.5 : 2,
            bgcolor: variant === 'auth' ? '#F8FAFC' : 'transparent',
            transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
            '& fieldset': {
              borderColor: variant === 'auth' ? '#E2E8F0' : undefined,
            },
            '&:hover': {
              bgcolor: variant === 'auth' ? '#F1F5F9' : undefined,
            },
            '&:hover fieldset': {
              borderColor: 'primary.main',
            },
            '&.Mui-focused': {
              bgcolor: variant === 'auth' ? '#FFFFFF' : undefined,
              boxShadow: variant === 'auth' ? '0 0 0 3px rgba(1, 163, 218, 0.12)' : 'none',
            },
            '&.Mui-focused fieldset': {
              borderWidth: 2,
            },
          },
          '& .MuiInputLabel-root': {
            fontWeight: variant === 'auth' ? 600 : 400,
            fontSize: variant === 'auth' ? '0.9rem' : undefined,
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: 'primary.main',
          },
          '& .MuiFormHelperText-root': {
            mx: 0,
            mt: 0.75,
          },
        }}
      >
        <InputLabel id={`${label}-label`}>{label}</InputLabel>
        <Select
          labelId={`${label}-label`}
          value={value}
          onChange={onChange}
          label={label}
          multiple={multiple}
          renderValue={renderValue}
          {...props}
        >
          {options.map((option) => {
            if (typeof option === 'object') {
              return (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              )
            }
            return (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            )
          })}
        </Select>
        {(error || helperText) && (
          <FormHelperText>{error || helperText}</FormHelperText>
        )}
      </FormControl>
    </Box>
  )
}

export default FormSelect

