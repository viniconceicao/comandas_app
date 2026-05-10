import { useForm, Controller } from 'react-hook-form';
import { TextField, Button, Box, MenuItem, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PageLayout from "../components/common/PageLayout";
import useValidationRules from '../hooks/useValidationRules';
import { useMasks } from '../hooks/useMasks';
import EnhancedTextField from '../components/common/EnhancedTextField';

const FuncionarioForm = () => {
    const { control, handleSubmit, formState: { errors } } = useForm();
    const validationRules = useValidationRules();
    const { applyCpfMask, applyPhoneMask } = useMasks();
    const navigate = useNavigate();

    const onSubmit = (data) => {
        console.log('Dados do funcionário:', data);
    };

    const handleCancel = () => {
        navigate('/funcionarios');
    };

    return (
        <PageLayout
            title="Dados do Funcionário"
            titleAdornment={
                <Avatar sx={{ width: 42, height: 42, bgcolor: 'rgba(255,255,255,0.12)', color: 'white', fontWeight: 700 }}>
                    F
                </Avatar>
            }
        >
            <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'grid', gap: 1 }}>
                <Controller
                    name="nome"
                    control={control}
                    defaultValue=""
                    rules={validationRules.nome}
                    render={({ field }) => (
                        <EnhancedTextField field={field} label="Nome" autoFocus placeholder="Nome completo" title="Nome do funcionário (obrigatório)" error={errors.nome} helperText={errors.nome?.message} maxLength={100} />
                    )}
                />

                <Controller
                    name="matricula"
                    control={control}
                    defaultValue=""
                    rules={validationRules.matricula}
                    render={({ field }) => (
                        <TextField {...field} label="Matrícula" fullWidth margin="normal" error={!!errors.matricula} helperText={errors.matricula?.message} />
                    )}
                />

                <Controller
                    name="cpf"
                    control={control}
                    defaultValue=""
                    rules={validationRules.cpf}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="CPF"
                            placeholder="000.000.000-00"
                            title="CPF do funcionário"
                            maskFn={applyCpfMask}
                            error={errors.cpf}
                            helperText={errors.cpf?.message}
                            digitsMax={11}
                            maxLength={14}
                        />
                    )}
                />

                <Controller
                    name="telefone"
                    control={control}
                    defaultValue=""
                    rules={validationRules.telefone}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="Telefone"
                            placeholder="(00) 00000-0000"
                            title="Telefone com DDD"
                            maskFn={applyPhoneMask}
                            error={errors.telefone}
                            helperText={errors.telefone?.message}
                            maxLength={15}
                        />
                    )}
                />

                <Controller
                    name="email"
                    control={control}
                    defaultValue=""
                    rules={validationRules.email}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="E-mail"
                            placeholder="usuario@dominio.com"
                            title="E-mail de acesso/contato"
                            error={errors.email}
                            helperText={errors.email?.message}
                            maxLength={100}
                            type="email"
                        />
                    )}
                />

                <Controller
                    name="grupo"
                    control={control}
                    defaultValue=""
                    rules={validationRules.grupo}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            select
                            label="Grupo"
                            fullWidth
                            margin="normal"
                            error={!!errors.grupo}
                            helperText={errors.grupo?.message}
                        >
                            <MenuItem value={1}>Administração</MenuItem>
                            <MenuItem value={2}>Operação</MenuItem>
                        </TextField>
                    )}
                />

                <Controller
                    name="login"
                    control={control}
                    defaultValue=""
                    rules={validationRules.login}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="Login"
                            placeholder="Usuário de acesso (máx 11)"
                            title="Login do usuário"
                            maxLength={11}
                            error={errors.login}
                            helperText={errors.login?.message}
                        />
                    )}
                />

                <Controller
                    name="senha"
                    control={control}
                    defaultValue=""
                    rules={validationRules.senha}
                    render={({ field }) => (
                        <EnhancedTextField {...field} field={field} label="Senha" type="password" fullWidth margin="normal" error={errors.senha} helperText={errors.senha?.message} />
                    )}
                />

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, gap: 1 }}>
                    <Button onClick={handleCancel}>Cancelar</Button>
                    <Button type="submit" variant="contained">Cadastrar</Button>
                </Box>
            </Box>
        </PageLayout>
    );
};

export default FuncionarioForm;
