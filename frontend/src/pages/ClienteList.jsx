import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Card, CardContent, Typography, Box, Divider, Avatar } from '@mui/material';
import { FiberNew } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import PageLayout from "../components/common/PageLayout";
import ActionButtons from "../components/common/ActionButtons";

function ClienteList() {
    const navigate = useNavigate();

    const clientes = [
        { id: 1, nome: 'Maria Oliveira', cpf: '111.222.333-44', telefone: '(47) 99999-4444' },
        { id: 2, nome: 'João Pereira', cpf: '222.333.444-55', telefone: '(47) 98888-5555' },
        { id: 3, nome: 'Fernanda Lima', cpf: '333.444.555-66', telefone: '(47) 97777-6666' }
    ];

    const actions = (
        <Button variant="contained" color="primary" onClick={() => navigate('/cliente')} startIcon={<FiberNew />} sx={{ fontWeight: 600, px: 2, py: 1 }}>
            Novo
        </Button>
    );

    const handleView = (item) => console.log('Visualizar cliente:', item);
    const handleEdit = (item) => navigate('/cliente', { state: item });
    const handleDelete = (item) => console.log('Excluir cliente:', item);

    const columns = [
        { field: 'id', headerName: 'ID' },
        { field: 'nome', headerName: 'Nome' },
        { field: 'cpf', headerName: 'CPF' },
        { field: 'telefone', headerName: 'Telefone' },
        { field: 'actions', headerName: 'Ações' }
    ];

    const renderDesktopRow = (cliente) => (
        <TableRow key={cliente.id} hover>
            {columns.map((column, index) => {
                if (column.field === 'id') return <TableCell key={index}>{cliente.id}</TableCell>;
                if (column.field === 'nome') return <TableCell key={index} sx={{ fontWeight: 500 }}>{cliente.nome}</TableCell>;
                if (column.field === 'cpf') return <TableCell key={index}>{cliente.cpf}</TableCell>;
                if (column.field === 'telefone') return <TableCell key={index}>{cliente.telefone}</TableCell>;
                if (column.field === 'actions') {
                    return (
                        <TableCell key={index}>
                            <ActionButtons item={cliente} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
                        </TableCell>
                    );
                }
                return null;
            })}
        </TableRow>
    );

    const renderMobileCard = (cliente) => (
        <Card key={cliente.id} sx={{ mb: 2 }}>
            <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ width: 56, height: 56, bgcolor: 'secondary.main', fontWeight: 700 }}>
                        {cliente.nome.charAt(0)}
                    </Avatar>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.05rem', fontWeight: 600 }}>
                            {cliente.nome}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            CPF {cliente.cpf}
                        </Typography>
                    </Box>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ display: 'grid', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">Telefone: {cliente.telefone}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                    <ActionButtons item={cliente} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
                </Box>
            </CardContent>
        </Card>
    );

    return (
        <PageLayout
            title="Clientes"
            titleAdornment={
                <Avatar src="/Perfil.png" alt="Perfil" sx={{ width: 82, height: 82 }} />
            }
            actions={actions}
        >
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                {columns.map((column, index) => (
                                    <TableCell key={index} sx={{ fontWeight: 600 }}>
                                        {column.headerName}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {clientes.map((cliente) => renderDesktopRow(cliente))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            <Box sx={{ display: { xs: 'block', md: 'none' } }}>
                {clientes.map((cliente) => renderMobileCard(cliente))}
            </Box>
        </PageLayout>
    );
}

export default ClienteList;
