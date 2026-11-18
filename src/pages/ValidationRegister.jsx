import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema } from '../schemas/forms'
import { useAuth } from '../context/AuthContext'
import { friendlyAuthError } from '../lib/errorMessages'

export default function ValidationRegister() {
  const { signUp, isDemo } = useAuth(); const navigate = useNavigate(); const [serverError, setServerError] = useState(''); const [success, setSuccess] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({ resolver: zodResolver(registerSchema), mode: 'onBlur' })
  const onSubmit = async (values) => { setServerError(''); setSuccess(''); try { await signUp(values.email, values.password); reset(); setSuccess(isDemo ? 'Cadastro realizado. Você já pode acessar a área de registros.' : 'Cadastro realizado. Confira seu e-mail para confirmar a conta.'); setTimeout(() => navigate('/registros'), 700) } catch (error) { setServerError(friendlyAuthError(error, 'register')) } }
  return <main className="validation-page"><section className="auth-panel"><Link className="brand" to="/">SPARTA<span>.</span></Link><div className="eyebrow">NOVO ACESSO</div><h1>Criar sua conta</h1><p className="muted">Cadastre-se para acessar a área protegida.</p>{isDemo && <div className="demo-note">Modo demonstração: os dados ficam somente neste navegador.</div>}{serverError && <div className="server-error" role="alert">{serverError}</div>}{success && <div className="success-message" role="status">{success}</div>}<form onSubmit={handleSubmit(onSubmit)} noValidate><label>E-mail<input type="email" autoComplete="email" {...register('email')} />{errors.email && <span className="field-error">{errors.email.message}</span>}</label><label>Senha<input type="password" autoComplete="new-password" {...register('password')} />{errors.password && <span className="field-error">{errors.password.message}</span>}</label><label>Confirmar senha<input type="password" autoComplete="new-password" {...register('confirmPassword')} />{errors.confirmPassword && <span className="field-error">{errors.confirmPassword.message}</span>}</label><button className="primary-button" disabled={isSubmitting}>{isSubmitting ? 'Salvando...' : 'Criar cadastro'}</button></form><p className="switch-link">Já possui acesso? <Link to="/login">Entrar</Link></p></section></main>
}
