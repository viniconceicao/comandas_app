import { useForm, Controller } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { Button, Box, Typography, Paper, Avatar } from "@mui/material";
import EnhancedTextField from "../common/EnhancedTextField";
import useValidationRules from "../../hooks/useValidationRules";
import showSnackbar from "../../utils/snackbar";

const LoginForm = () => {

    const validationRules = useValidationRules();
    // hook para gerenciar o formulário
    // useForm é usado para gerenciar o estado do formulário, como os valores dos campos e as validações.
    // retorna um objeto com várias propriedades e métodos, como control, handleSubmit, reset e formState.
    // register é usado para registrar os campos do formulário no gerenciador do react-hook-form.
    // handleSubmit é uma função que lida com o envio do formulário e valida os dados.
    // formState é um objeto que contém o estado do formulário, como erros de validação e se o formulário está sendo enviado.
    const { control, handleSubmit, formState: { errors } } = useForm();

    // useAuth é um hook personalizado que fornece acesso ao contexto de autenticação
    // login é uma função que realiza o login do usuário
    const { login } = useAuth();

    // função que chama o login do AuthContext ao enviar o formulário
    const onSubmit = (data) => {
        const { usuario, senha } = data;
        // chama o login do contexto
        login(usuario, senha);
        // Verifica se o AuthContext salvou o login no sessionStorage
        const ok = sessionStorage.getItem('loginRealizado') === 'true';
        if (ok) {
            showSnackbar('Login realizado com sucesso!', 'success');
        } else {
            showSnackbar('Usuário ou senha inválidos', 'error');
        }
    };

    // renderização do componente
    // incluir return aqui - copiar da outra página
    return (
        <Box className="login-page" sx={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 2, sm: 3 } }}>
            <Paper className="login-card" elevation={8} sx={{ p: { xs: 3, sm: 4 }, maxWidth: 420, width: '100%', borderRadius: 3 }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Avatar
                        className="login-avatar"
                        src="/favicon_io/ze-android-chrome-192x192.png"
                        imgProps={{
                            srcSet: '/favicon_io/ze-favicon-32x32.png 1x, /favicon_io/ze-android-chrome-192x192.png 2x',
                            sizes: '64px',
                            loading: 'eager',
                            decoding: 'async'
                        }}
                        alt="Logo Comandas do Zé"
                        sx={{ width: 64, height: 64, mx: 'auto', mb: 2 }}
                    />
                    <Typography className="login-title" variant="h4" component="h1" sx={{ mb: 1 }}>
                        Comandas do Zé
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Faça login para acessar o sistema
                    </Typography>
                </Box>

                {/* Formulário */}
                <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                    <Controller
                        name="usuario" control={control} defaultValue=""
                            rules={ validationRules.usuario }
                            render={({ field }) => (
                                <EnhancedTextField
                                    field={field}
                                    label="Usuário"
                                    placeholder="CPF ou usuário (máx 11)"
                                    title="Nome de usuário ou CPF"
                                    autoFocus
                                    maxLength={11}
                                    error={errors.usuario}
                                    helperText={errors.usuario?.message}
                                />
                            )}
                        />
                    <Controller
                        name="senha" control={control} defaultValue=""
                        rules={ validationRules.senha }
                        render={({ field }) => (
                            <EnhancedTextField
                                field={field}
                                label="Senha"
                                type="password"
                                placeholder="Sua senha"
                                error={errors.senha}
                                helperText={errors.senha?.message}
                            />
                        )}
                    />
                        <Button type="submit" variant="contained" color="secondary" fullWidth size="large" sx={{ py: 1.5, mt: 1 }}>
                            Entrar
                    </Button>
                </Box>

            </Paper>
        </Box>
    );
};

export default LoginForm;