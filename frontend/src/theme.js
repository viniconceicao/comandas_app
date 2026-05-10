import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: { main: '#0f172a', contrastText: '#e6eef8' },
        secondary: { main: '#f59e0b', contrastText: '#081028' },
        success: { main: '#10b981' },
        error: { main: '#ef4444' },
        text: { primary: '#e6eef8', secondary: '#9fb0c8' },
        background: { default: '#071122', paper: 'rgba(8,18,28,0.72)' },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h4: { fontWeight: 700 },
        h5: { fontWeight: 700 },
    },
    shape: { borderRadius: 8 },
    components: {
        MuiButton: {
            styleOverrides: {
                root: { textTransform: 'none', fontWeight: 700, borderRadius: 10, paddingLeft: 14, paddingRight: 14 },
                containedPrimary: {
                    background: 'linear-gradient(90deg,#f59e0b,#fbbf24)',
                    color: '#081028',
                    boxShadow: '0 8px 26px rgba(245,158,11,0.12)'
                },
                containedSecondary: {
                    background: 'linear-gradient(90deg,#06b6d4,#0891b2)',
                    color: '#041026',
                    boxShadow: '0 8px 26px rgba(6,182,212,0.08)'
                },
                outlinedPrimary: {
                    border: '1px solid rgba(245,158,11,0.18)',
                    color: '#f59e0b',
                    background: 'rgba(245,158,11,0.02)'
                },
                textPrimary: {
                    color: '#f59e0b'
                }
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.06)' },
                    color: 'inherit'
                }
            }
        },
        MuiPaper: {
            styleOverrides: {
                root: { background: 'rgba(8,18,28,0.72)', border: '1px solid rgba(255,255,255,0.04)', boxShadow: '0 8px 24px rgba(2,6,23,0.6)' }
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    background: '#ffffff',
                    color: '#0f172a',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 20px 48px rgba(15, 23, 42, 0.28)'
                }
            }
        },
        MuiDialogTitle: {
            styleOverrides: {
                root: {
                    color: '#0f172a'
                }
            }
        },
        MuiDialogContent: {
            styleOverrides: {
                root: {
                    color: '#0f172a'
                }
            }
        },
        MuiDialogActions: {
            styleOverrides: {
                root: {
                    color: '#0f172a'
                }
            }
        },
        MuiAppBar: {
            styleOverrides: {
                root: { background: 'linear-gradient(135deg,#041226 0%, #072033 100%)' },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 8,
                        '&.Mui-focused fieldset': { borderColor: '#f59e0b'},
                    },
                },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    color: '#9fb0c8',
                    '&.Mui-focused': { color: '#e6eef8' },
                }
            }
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    color: '#e6eef8',
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255,255,255,0.06)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255,255,255,0.12)'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#f59e0b'
                    },
                    '& .MuiInputBase-input': {
                        color: '#e6eef8'
                    }
                }
            }
        },
        MuiTableRow: {
            styleOverrides: {
                root: {
                    transition: 'background-color 0.18s ease, transform 0.18s ease',
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.03)' }
                }
            }
        }
    },
});