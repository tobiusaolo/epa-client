import { createTheme } from '@mui/material/styles'
import { ICON_COLOR, BRAND_ORANGE, BRAND_ORANGE_DARK, BRAND_ORANGE_LIGHT } from './constants/brand'

const theme = createTheme({
  palette: {
    primary: {
      main: '#01A3DA',
      light: '#E3F2FD',
      dark: '#0178A3',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#1A1A1A',
      light: '#424242',
      dark: '#000000',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FAFAFA', // Slight off-white to make white cards pop
      paper: '#FFFFFF',
    },
    text: {
      primary: '#111827',
      secondary: '#6B7280',
    },
    success: {
      main: '#10B981',
      light: '#D1FAE5',
      dark: '#059669',
    },
    warning: {
      main: '#F58220',
      light: '#FFF0E0',
      dark: '#E06810',
    },
    error: {
      main: '#EF4444',
      light: '#FEE2E2',
      dark: '#DC2626',
    },
    info: {
      main: '#01A3DA',
      light: '#E3F2FD',
      dark: '#0178A3',
    },
    divider: '#E5E7EB',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 14,
    h1: {
      fontFamily: '"Outfit", sans-serif',
      fontSize: '2.5rem',
      fontWeight: 800,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Outfit", sans-serif',
      fontSize: '2rem',
      fontWeight: 800,
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontFamily: '"Outfit", sans-serif',
      fontSize: '1.5rem',
      fontWeight: 700,
      lineHeight: 1.4,
    },
    h4: {
      fontFamily: '"Outfit", sans-serif',
      fontSize: '1.25rem',
      fontWeight: 700,
      lineHeight: 1.4,
    },
    h5: {
      fontFamily: '"Outfit", sans-serif',
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontFamily: '"Outfit", sans-serif',
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '0.95rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.57,
    },
    button: {
      fontFamily: '"Outfit", sans-serif',
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          color: ICON_COLOR,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: false,
      },
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 9999,
          padding: '10px 28px',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': {
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        contained: {
          boxShadow: '0 4px 14px rgba(15, 23, 42, 0.14)',
          '&:hover': {
            boxShadow: '0 8px 22px rgba(15, 23, 42, 0.18)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #01A3DA 0%, #0178A3 55%, #F58220 100%)',
          boxShadow: '0 4px 16px rgba(245, 130, 32, 0.32)',
          '&:hover': {
            boxShadow: '0 8px 24px rgba(245, 130, 32, 0.4)',
          },
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #1A1A1A 0%, #000000 100%)',
          boxShadow: '0 4px 14px rgba(26, 26, 26, 0.28)',
          '&:hover': {
            boxShadow: '0 8px 22px rgba(26, 26, 26, 0.34)',
          },
        },
        containedError: {
          boxShadow: '0 4px 14px rgba(239, 68, 68, 0.28)',
          '&:hover': {
            boxShadow: '0 8px 22px rgba(239, 68, 68, 0.36)',
          },
        },
        outlined: {
          borderWidth: 1.5,
          boxShadow: '0 2px 10px rgba(15, 23, 42, 0.08)',
          '&:hover': {
            borderWidth: 1.5,
            boxShadow: '0 6px 18px rgba(15, 23, 42, 0.12)',
          },
        },
        text: {
          boxShadow: '0 1px 6px rgba(15, 23, 42, 0.06)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.1)',
          },
        },
        sizeLarge: {
          borderRadius: 9999,
          padding: '12px 32px',
        },
        sizeSmall: {
          borderRadius: 9999,
          padding: '6px 18px',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.12)',
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: '9999px !important',
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 24px rgba(0,0,0,0.03)',
          borderRadius: 0,
          border: '1px solid #E5E7EB',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          backgroundImage: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: 0,
        },
        elevation1: {
          boxShadow: '0 4px 24px rgba(0,0,0,0.03)',
        },
      },
    },
  },
})

export default theme
