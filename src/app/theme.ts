import { createTheme } from '@mui/material/styles';

export const FONT_HEADING = "'Montserrat', sans-serif";

export const COLORS = {
  pageBg: '#072A46',
  panelBg: '#13628F',
  panelBgHover: '#1670A3',
  panelBorder: 'rgba(255, 255, 255, 0.1)',
  innerBarBg: '#312F3C',
  dropdownBg: '#6D7FE9',
  dropdownHover: '#7D8EF0',
  playBattleRed: '#D60000',
  playBattleRedHover: '#EB1414',
  playBattleBorder: '#800000',
  trackBg: 'rgba(7, 42, 70, 0.45)',
  startFight: '#A3089A',
  startFightHover: '#B80FAE',
  resetRed: '#EE3E2E',
  resetRedHover: '#D82E1E',
  resetRedBorder: '#B91C1C',
  drawYellow: '#FDE021',
  starSilver: '#DDECF7',
  textPrimary: '#FFFFFF',
  textMuted: 'rgba(255, 255, 255, 0.72)',
  inputBg: '#FFFFFF',
  inputText: '#1F1F1F',
} as const;

export const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: COLORS.pageBg,
      paper: COLORS.panelBg,
    },
    primary: {
      main: COLORS.startFight,
    },
    error: {
      main: COLORS.resetRed,
    },
    text: {
      primary: COLORS.textPrimary,
      secondary: COLORS.textMuted,
    },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    h1: {
      fontFamily: FONT_HEADING,
      fontWeight: 900,
    },
    h2: {
      fontFamily: FONT_HEADING,
      fontWeight: 900,
    },
    h3: {
      fontFamily: FONT_HEADING,
      fontWeight: 800,
    },
    button: {
      fontFamily: FONT_HEADING,
      fontWeight: 800,
      textTransform: 'uppercase',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: COLORS.pageBg,
          color: COLORS.textPrimary,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
  },
});
