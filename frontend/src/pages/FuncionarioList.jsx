import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Card, CardContent, Typography, Box, Divider, Avatar } from '@mui/material';
import { FiberNew } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import PageLayout from "../components/common/PageLayout";
import ActionButtons from "../components/common/ActionButtons";

function FuncionarioList() {
    const navigate = useNavigate();

    const funcionarios = [
        { id: 1, nome: 'Ana Silva', matricula: 'F001', cpf: '123.456.789-01', telefone: '(47) 99999-1111', grupo: 1 },
        { id: 2, nome: 'Bruno Santos', matricula: 'F002', cpf: '987.654.321-00', telefone: '(47) 98888-2222', grupo: 2 },
        { id: 3, nome: 'Carla Souza', matricula: 'F003', cpf: '456.789.123-45', telefone: '(47) 97777-3333', grupo: 1 }
    ];

    const actions = (
        <Button variant="contained" color="primary" onClick={() => navigate('/funcionario')} startIcon={<FiberNew />} sx={{ fontWeight: 600, px: 2, py: 1 }}>
            Novo
        </Button>
    );

    const handleView = (item) => console.log('Visualizar funcionário:', item);
    const handleEdit = (item) => navigate('/funcionario', { state: item });
    const handleDelete = (item) => console.log('Excluir funcionário:', item);

    const formatGrupo = (grupo) => {
        if (grupo === 1) return 'Administração';
        if (grupo === 2) return 'Operação';
        return `Grupo ${grupo}`;
    };

    const columns = [
        { field: 'id', headerName: 'ID' },
        { field: 'nome', headerName: 'Nome' },
        { field: 'matricula', headerName: 'Matrícula' },
        { field: 'cpf', headerName: 'CPF' },
        { field: 'telefone', headerName: 'Telefone' },
        { field: 'grupo', headerName: 'Grupo' },
        { field: 'actions', headerName: 'Ações' }
    ];

    const renderDesktopRow = (funcionario) => (
        <TableRow key={funcionario.id} hover>
            {columns.map((column, index) => {
                if (column.field === 'id') return <TableCell key={index}>{funcionario.id}</TableCell>;
                if (column.field === 'nome') return <TableCell key={index} sx={{ fontWeight: 500 }}>{funcionario.nome}</TableCell>;
                if (column.field === 'matricula') return <TableCell key={index}>{funcionario.matricula}</TableCell>;
                if (column.field === 'cpf') return <TableCell key={index}>{funcionario.cpf}</TableCell>;
                if (column.field === 'telefone') return <TableCell key={index}>{funcionario.telefone || '-'}</TableCell>;
                if (column.field === 'grupo') return <TableCell key={index}>{formatGrupo(funcionario.grupo)}</TableCell>;
                if (column.field === 'actions') {
                    return (
                        <TableCell key={index}>
                            <ActionButtons item={funcionario} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
                        </TableCell>
                    );
                }
                return null;
            })}
        </TableRow>
    );

    const renderMobileCard = (funcionario) => (
        <Card key={funcionario.id} sx={{ mb: 2 }}>
            <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main', fontWeight: 700 }}>
                        {funcionario.nome.charAt(0)}
                    </Avatar>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.05rem', fontWeight: 600 }}>
                            {funcionario.nome}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {funcionario.matricula}
                        </Typography>
                    </Box>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ display: 'grid', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">CPF: {funcionario.cpf}</Typography>
                    <Typography variant="body2" color="text.secondary">Telefone: {funcionario.telefone || '-'}</Typography>
                    <Typography variant="body2" color="text.secondary">Grupo: {formatGrupo(funcionario.grupo)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                    <ActionButtons item={funcionario} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
                </Box>
            </CardContent>
        </Card>
    );

    return (
        <PageLayout
            title="Funcionários"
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
                            {funcionarios.map((funcionario) => renderDesktopRow(funcionario))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            <Box sx={{ display: { xs: 'block', md: 'none' } }}>
                {funcionarios.map((funcionario) => renderMobileCard(funcionario))}
            </Box>
        </PageLayout>
    );
}

export default FuncionarioList;
