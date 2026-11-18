import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema } from '../schemas/forms'
import { useAuth } from '../context/AuthContext'
import { friendlyAuthError } from '../lib/errorMessages'

export default function ValidationLogin() {
  const { signIn, isDemo } = useAuth(); const navigate = useNavigate(); const location = useLocation(); const [serverError, setServerError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema), mode: 'onBlur' })
  const onSubmit = async (values) => { setServerError(''); try { await signIn(values.email, values.password); navigate(location.state?.from || '/registros') } catch (error) { setServerError(friendlyAuthError(error, 'login')) } }
  return <main className="validation-page"><section className="auth-panel"><Link className="brand" to="/">SPARTA<span>.</span></Link><div className="eyebrow">ÁREA DO ALUNO</div><h1>Entrar na Sparta</h1><p className="muted">Acesse seus registros e acompanhe sua evolução.</p>{isDemo && <div className="demo-note">Modo demonstração: use aluno@sparta.com e 123456.</div>}{serverError && <div className="server-error" role="alert">{serverError}</div>}<form onSubmit={handleSubmit(onSubmit)} noValidate><label>E-mail<input type="email" autoComplete="email" {...register('email')} />{errors.email && <span className="field-error">{errors.email.message}</span>}</label><label>Senha<input type="password" autoComplete="current-password" {...register('password')} />{errors.password && <span className="field-error">{errors.password.message}</span>}</label><button className="primary-button" disabled={isSubmitting}>{isSubmitting ? 'Entrando...' : 'Entrar'}</button></form><p className="switch-link">Ainda não tem conta? <Link to="/registro">Criar cadastro</Link></p></section></main>
}
