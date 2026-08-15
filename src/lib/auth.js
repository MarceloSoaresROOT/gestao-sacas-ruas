// Contas pré-definidas para facilidade de teste e uso imediato
export const PREDEFINED_USERS = [
  {
    id: 'usr-admin',
    user: 'admin',
    email: 'admin@sacacontrol.com',
    password: 'admin123',
    nome: 'Administrador Geral',
    role: 'admin' // Privilégios totais: Zerar contador 24h, Baixar Relatório, Criar, Editar, Apagar
  },
  {
    id: 'usr-operador',
    user: 'operador',
    email: 'operador@sacacontrol.com',
    password: 'operador123',
    nome: 'Operador de Campo',
    role: 'user' // Privilégios: Criar, Editar, Apagar sacas
  }
];

export function authenticate(loginOrEmail, password) {
  const user = PREDEFINED_USERS.find(
    u => (u.user.toLowerCase() === loginOrEmail.toLowerCase() || u.email.toLowerCase() === loginOrEmail.toLowerCase()) && u.password === password
  );
  if (user) {
    return {
      id: user.id,
      user: user.user,
      nome: user.nome,
      role: user.role
    };
  }
  return null;
}
