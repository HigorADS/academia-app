export function friendlyAuthError(error, context = 'auth') {
  const code = error?.code || error?.status
  if (context === 'login' || code === 'invalid_credentials' || code === 400) return 'Não foi possível entrar. Confira o e-mail e a senha.'
  if (code === 'user_already_exists' || /already registered|already exists/i.test(error?.message || '')) return 'Este e-mail já está cadastrado.'
  if (code === 'weak_password') return 'Escolha uma senha mais forte.'
  if (code === '23505') return 'Este registro já existe.'
  if (code === '23514') return 'Os dados não atendem às regras do banco de dados.'
  if (code === '42501') return 'Você não tem permissão para realizar esta ação.'
  return 'Não foi possível concluir a operação. Tente novamente.'
}
