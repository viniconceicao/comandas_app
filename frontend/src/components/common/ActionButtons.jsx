import { Box, IconButton } from '@mui/material';
import { Edit, Delete, Visibility } from '@mui/icons-material';

const ActionButtons = ({ item, onView, onEdit, onDelete }) => (
    <Box sx={{ display: 'flex', gap: 1 }}>
        <IconButton
            size="small"
            color="primary"
            sx={{
                width: 40,
                height: 40,
                transition: 'all 0.2s ease',
                '& .MuiSvgIcon-root': {
                    color: '#60a5fa',
                    transition: 'color 0.2s ease'
                },
                '&:hover': {
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 18px rgba(37, 99, 235, 0.35)',
                    '& .MuiSvgIcon-root': {
                        color: '#ffffff'
                    }
                }
            }}
            title="Visualizar"
            onClick={() => onView(item)}
        >
            <Visibility fontSize="small" />
        </IconButton>
        <IconButton
            size="small"
            color="secondary"
            sx={{
                width: 40,
                height: 40,
                transition: 'all 0.2s ease',
                '& .MuiSvgIcon-root': {
                    color: '#fbbf24',
                    transition: 'color 0.2s ease'
                },
                '&:hover': {
                    backgroundColor: '#f59e0b',
                    color: '#ffffff',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 18px rgba(245, 158, 11, 0.35)',
                    '& .MuiSvgIcon-root': {
                        color: '#ffffff'
                    }
                }
            }}
            title="Editar"
            onClick={() => onEdit(item)}
        >
            <Edit fontSize="small" />
        </IconButton>
        <IconButton
            size="small"
            color="error"
            sx={{
                width: 40,
                height: 40,
                transition: 'all 0.2s ease',
                '& .MuiSvgIcon-root': {
                    color: '#f87171',
                    transition: 'color 0.2s ease'
                },
                '&:hover': {
                    backgroundColor: '#ef4444',
                    color: '#ffffff',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 18px rgba(239, 68, 68, 0.35)',
                    '& .MuiSvgIcon-root': {
                        color: '#ffffff'
                    }
                }
            }}
            title="Excluir"
            onClick={() => onDelete(item)}
        >
            <Delete fontSize="small" />
        </IconButton>
    </Box>
);

export default ActionButtons;