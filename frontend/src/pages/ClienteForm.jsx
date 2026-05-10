import { useForm, Controller } from 'react-hook-form';
import { TextField, Button, Box, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PageLayout from "../components/common/PageLayout";
import useValidationRules from '../hooks/useValidationRules';
import { useMasks } from '../hooks/useMasks';
import EnhancedTextField from '../components/common/EnhancedTextField';

const ClienteForm = () => {
    const { control, handleSubmit, formState: { errors } } = useForm();
    const validationRules = useValidationRules();
    const { applyCpfMask, applyPhoneMask } = useMasks();
    const navigate = useNavigate();

    const onSubmit = (data) => {
        console.log('Dados do cliente:', data);
    };

    const handleCancel = () => {
        navigate('/clientes');
    };

    return (
        <PageLayout
            title="Dados do Cliente"
            titleAdornment={
                <Avatar sx={{ width: 42, height: 42, bgcolor: 'rgba(255,255,255,0.12)', color: 'white', fontWeight: 700 }}>
                    C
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
                        <EnhancedTextField field={field} label="Nome" autoFocus placeholder="Digite o nome completo" title="Nome do cliente (obrigatório)" error={errors.nome} helperText={errors.nome?.message} maxLength={100} />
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
                            title="CPF do cliente"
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
                    rules={{
                        ...validationRules.telefone,
                        validate: (v) => {
                            const cleaned = useMasks().cleanPhone(v);
                            return (cleaned.length === 10 || cleaned.length === 11) || 'Telefone inválido (10 ou 11 dígitos)';
                        }
                    }}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="Telefone"
                            placeholder="(00) 00000-0000"
                            title="Telefone com DDD"
                            maskFn={applyPhoneMask}
                            error={errors.telefone}
                            helperText={errors.telefone?.message}
                            digitsMax={11}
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
                            placeholder="exemplo@dominio.com"
                            title="E-mail para contato"
                            error={errors.email}
                            helperText={errors.email?.message}
                            maxLength={100}
                            type="email"
                        />
                    )}
                />

                <Controller
                    name="cep"
                    control={control}
                    defaultValue=""
                    rules={validationRules.cep}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="CEP"
                            placeholder="00000000"
                            title="CEP (somente números)"
                            maxLength={8}
                            error={errors.cep}
                            helperText={errors.cep?.message}
                        />
                    )}
                />

                <Controller
                    name="endereco"
                    control={control}
                    defaultValue=""
                    rules={validationRules.endereco}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="Endereço"
                            placeholder="Rua, número, complemento"
                            title="Endereço (máx 150 caracteres)"
                            maxLength={150}
                            error={errors.endereco}
                            helperText={errors.endereco?.message}
                        />
                    )}
                />

                <Controller
                    name="bairro"
                    control={control}
                    defaultValue=""
                    rules={validationRules.bairro}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="Bairro"
                            placeholder="Bairro"
                            title="Bairro (máx 50 caracteres)"
                            maxLength={50}
                            error={errors.bairro}
                            helperText={errors.bairro?.message}
                        />
                    )}
                />

                <Controller
                    name="cidade"
                    control={control}
                    defaultValue=""
                    rules={validationRules.cidade}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="Cidade"
                            placeholder="Cidade"
                            title="Cidade (máx 50 caracteres)"
                            maxLength={50}
                            error={errors.cidade}
                            helperText={errors.cidade?.message}
                        />
                    )}
                />

                <Controller
                    name="observacao"
                    control={control}
                    defaultValue=""
                    rules={validationRules.observacao}
                    render={({ field }) => (
                        <EnhancedTextField
                            field={field}
                            label="Observação"
                            placeholder="Observações adicionais (máx 200 caracteres)"
                            title="Observações"
                            maxLength={200}
                            multiline
                            rows={3}
                            error={errors.observacao}
                            helperText={errors.observacao?.message}
                        />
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

export default ClienteForm;
