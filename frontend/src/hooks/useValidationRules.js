export const useValidationRules = () => ({
    nome: { required: 'Nome é obrigatório', maxLength: { value: 100, message: 'Máximo 100 caracteres' } },
    usuario: { required: 'Usuário é obrigatório', maxLength: { value: 11, message: 'Máximo 11 caracteres' } },
    email: { required: 'E-mail é obrigatório', maxLength: { value: 100, message: 'Máximo 100 caracteres' }, pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'E-mail inválido' } },
    cpf: { required: 'CPF é obrigatório' },
    telefone: { required: 'Telefone é obrigatório', minLength: { value: 10, message: 'Telefone inválido' }, maxLength: { value: 15, message: 'Telefone inválido' } },
    matricula: { required: 'Matrícula é obrigatório' },
    senha: {
        required: 'Senha é obrigatória',
        minLength: { value: 6, message: 'Senha deve ter pelo menos 6 caracteres' }
    },
    grupo: { required: 'Grupo é obrigatório' },
    descricao: { required: 'Descrição é obrigatória', maxLength: { value: 150, message: 'Máximo 150 caracteres' } },
    valor_unitario: {
        required: 'Valor unitário é obrigatório',
        min: { value: 0, message: 'Valor deve ser maior que 0' }
    },
    cep: { required: false, minLength: { value: 8, message: 'CEP inválido' }, maxLength: { value: 8, message: 'CEP inválido' } },
    endereco: { required: false, maxLength: { value: 150, message: 'Máximo 150 caracteres' } },
    observacao: { required: false, maxLength: { value: 200, message: 'Máximo 200 caracteres' } },
    bairro: { required: false, maxLength: { value: 50, message: 'Máximo 50 caracteres' } },
    cidade: { required: false, maxLength: { value: 50, message: 'Máximo 50 caracteres' } },
    login: { required: false, maxLength: { value: 11, message: 'Máximo 11 caracteres' } },
});

export default useValidationRules;

// Vai faltar utilizar diferentes FavIcons instalando no site, Fazer uma estilização diferente