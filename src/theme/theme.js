import { createTheme } from '@mui/material/styles';

const getTheme = (direction = 'ltr') =>
  createTheme({
    direction,
    palette: {
      mode: 'light',
      primary: {
        main: '#0A1628',
        light: '#1C2E4A',
        dark: '#060D1A',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#C8922A',
        light: '#E5B04A',
        dark: '#A07520',
        contrastText: '#FFFFFF',
      },
      background: {
        default: '#F9F7F4',
        paper: '#FFFFFF',
      },
      text: {
        primary: '#0A1628',
        secondary: '#5A6478',
      },
      success: { main: '#2E7D52' },
      error: { main: '#C62828' },
      divider: '#E8E4DC',
    },
    typography: {
      fontFamily:
        direction === 'rtl'
          ? '"Noto Sans Arabic", "DM Sans", sans-serif'
          : '"DM Sans", "Noto Sans Arabic", sans-serif',
      h1: {
        fontFamily:
          direction === 'rtl'
            ? '"Noto Sans Arabic", sans-serif'
            : '"Cormorant Garamond", serif',
        fontWeight: 600,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily:
          direction === 'rtl'
            ? '"Noto Sans Arabic", sans-serif'
            : '"Cormorant Garamond", serif',
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontFamily:
          direction === 'rtl'
            ? '"Noto Sans Arabic", sans-serif'
            : '"Cormorant Garamond", serif',
        fontWeight: 600,
      },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 500 },
    },
    shape: { borderRadius: 12 },
    shadows: [
      'none',
      '0 1px 4px rgba(10,22,40,0.06)',
      '0 2px 8px rgba(10,22,40,0.08)',
      '0 4px 16px rgba(10,22,40,0.1)',
      '0 8px 32px rgba(10,22,40,0.12)',
      ...Array(20).fill('none'),
    ],
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            padding: '10px 24px',
            fontWeight: 500,
            fontSize: '0.95rem',
          },
          containedPrimary: {
            background: 'linear-gradient(135deg, #0A1628 0%, #1C2E4A 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #060D1A 0%, #0A1628 100%)',
              boxShadow: '0 4px 20px rgba(10,22,40,0.3)',
            },
          },
          containedSecondary: {
            background: 'linear-gradient(135deg, #C8922A 0%, #E5B04A 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #A07520 0%, #C8922A 100%)',
              boxShadow: '0 4px 20px rgba(200,146,42,0.3)',
            },
          },
          outlined: {
            borderWidth: '1.5px',
            '&:hover': { borderWidth: '1.5px' },
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#C8922A',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#0A1628',
                borderWidth: 2,
              },
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            boxShadow: '0 2px 12px rgba(10,22,40,0.08)',
            border: '1px solid #F0EDE8',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            background: 'rgba(249,247,244,0.95)',
            backdropFilter: 'blur(12px)',
            color: '#0A1628',
            boxShadow: '0 1px 0 #E8E4DC',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 8 },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: 10 },
        },
      },
    },
  });

export default getTheme;
