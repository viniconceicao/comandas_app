import { Snackbar, Alert, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import { useEffect, useState } from 'react';

const snackbarStylesBySeverity = {
	success: {
		backgroundColor: '#ecfdf3',
		color: '#14532d',
		border: '1px solid #86efac'
	},
	error: {
		backgroundColor: '#fef2f2',
		color: '#7f1d1d',
		border: '1px solid #fca5a5'
	},
	warning: {
		backgroundColor: '#fffbeb',
		color: '#78350f',
		border: '1px solid #fcd34d'
	},
	info: {
		backgroundColor: '#eff6ff',
		color: '#1e3a8a',
		border: '1px solid #93c5fd'
	}
};

const SnackbarGlobal = () => {
	const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'error' });
	const [dialog, setDialog] = useState({ open: false, title: '', message: '', onConfirm: null });

	useEffect(() => {
		const handleShowSnackbar = (event) => {
			const { message, severity } = event.detail;
			setSnackbar({ open: true, message, severity });
		};

		const handleShowConfirm = (event) => {
			const { title, message, onConfirm } = event.detail;
			setDialog({ open: true, title, message, onConfirm });
		};

		window.addEventListener('showSnackbar', handleShowSnackbar);
		window.addEventListener('showConfirm', handleShowConfirm);

		return () => {
			window.removeEventListener('showSnackbar', handleShowSnackbar);
			window.removeEventListener('showConfirm', handleShowConfirm);
		};
	}, []);

	return (
		<>
			<Snackbar
				open={snackbar.open}
				autoHideDuration={6000}
				onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
				anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
				sx={{ mt: 2, zIndex: 9999 }}
			>
				<Alert
					onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
					severity={snackbar.severity}
					variant="filled"
					sx={{
						width: '100%',
						minWidth: 320,
						fontWeight: 600,
						alignItems: 'center',
						'& .MuiAlert-icon, & .MuiAlert-action': {
							color: 'inherit'
						},
						...snackbarStylesBySeverity[snackbar.severity]
					}}
				>
					{snackbar.message}
				</Alert>
			</Snackbar>

			<Dialog open={dialog.open} onClose={() => setDialog((prev) => ({ ...prev, open: false }))} maxWidth="sm" fullWidth>
				<DialogTitle sx={{ color: 'error.main' }}>
					{dialog.title}
				</DialogTitle>

				<DialogContent>
					<Typography variant="body1">
						{dialog.message}
					</Typography>
				</DialogContent>

				<DialogActions>
					<Button onClick={() => setDialog((prev) => ({ ...prev, open: false }))} color="inherit">
						Cancelar
					</Button>
					<Button
						onClick={() => {
							if (dialog.onConfirm) {
								dialog.onConfirm();
							}
							setDialog((prev) => ({ ...prev, open: false }));
						}}
						color="error"
						variant="contained"
					>
						Confirmar
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};

export default SnackbarGlobal;