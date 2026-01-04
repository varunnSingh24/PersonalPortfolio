import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#00f3ff', // Cyan accent
        },
        secondary: {
            main: '#bc13fe', // Purple accent
        },
        background: {
            default: '#0a0a0a',
            paper: 'rgba(255, 255, 255, 0.05)',
        },
        text: {
            primary: '#ffffff',
            secondary: '#a0a0a0',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            lineHeight: 1.1,
        },
        h2: {
            fontWeight: 700,
            marginBottom: '3rem',
        },
        mono: {
            fontFamily: '"Fira Code", monospace',
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '4px',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    letterSpacing: '1px',
                    padding: '10px 30px',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: '12px',
                    backgroundImage: 'none',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                }
            }
        }
    },
});

export default theme;
