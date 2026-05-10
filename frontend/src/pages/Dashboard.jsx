import {
    Typography,
    Box
} from "@mui/material";
import PageLayout from "../components/common/PageLayout";

const Dashboard = () => {
    const dateStr = new Date().toLocaleDateString('pt-BR', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    return (
        <PageLayout title="Dashboard" maxWidth="xl">
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                        Bem-vindo ao Comandas do Zé!
                    </Typography>
                    <Typography variant="body1" color="text.secondary">{dateStr}</Typography>
                </Box>
            </Box>
        </PageLayout>
    );
};

export default Dashboard;