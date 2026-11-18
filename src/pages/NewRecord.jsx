import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { recordSchema } from '../schemas/forms'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { friendlyAuthError } from '../lib/errorMessages'

export default function NewRecord() {
  const { user, isDemo } = useAuth(); const navigate = useNavigate(); const [serverError, setServerError] = useState(''); const [success, setSuccess] = useState('')
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(recordSchema), defaultValues: { title: '', description: '' }, mode: 'onBlur' })
  const onSubmit = async (values) => { setServerError(''); try { if (isDemo) { const records = JSON.parse(localStorage.getItem('sparta-records') || '[]'); records.unshift({ ...values, id: crypto.randomUUID(), user_id: user.id, created_at: new Date().toISOString() }); localStorage.setItem('sparta-records', JSON.stringify(records)); reset(); setSuccess('Registro salvo com sucesso.'); setTimeout(() => navigate('/registros'), 600); return } const { error } = await supabase.from('records').insert({ ...values, user_id: user.id }); if (error) throw error; reset(); setSuccess('Registro salvo com sucesso.'); setTimeout(() => navigate('/registros'), 600) } catch (error) { setServerError(friendlyAuthError(error)) } }
  return <main className="validation-page"><section className="form-panel"><Link className="back-link" to="/registros">← Voltar aos registros</Link><div className="eyebrow">NOVO REGISTRO</div><h1>Adicionar registro</h1><p className="muted">Os dados serão associados à sua conta autenticada.</p>{serverError && <div className="server-error" role="alert">{serverError}</div>}{success && <div className="success-message" role="status">{success}</div>}<form onSubmit={handleSubmit(onSubmit)} noValidate><label>Título<input placeholder="Ex.: Treino de pernas" {...register('title')} />{errors.title && <span className="field-error">{errors.title.message}</span>}</label><label>Descrição<textarea rows="5" placeholder="Descreva o registro (opcional)" {...register('description')} />{errors.description && <span className="field-error">{errors.description.message}</span>}</label><div className="form-actions"><Link className="ghost-button link-button" to="/registros">Cancelar</Link><button className="primary-button" disabled={isSubmitting}>{isSubmitting ? 'Salvando...' : 'Salvar registro'}</button></div></form></section></main>
}
