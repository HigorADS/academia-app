import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { friendlyAuthError } from '../lib/errorMessages'

const DEMO_RECORDS = [{ id: '1', title: 'Avaliação inicial', description: 'Análise de objetivos e composição do treino.', created_at: '2026-11-01' }]

export default function Records() {
  const { user, signOut, isDemo } = useAuth(); const [records, setRecords] = useState([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true)
  useEffect(() => { async function load() { if (isDemo) { setRecords(JSON.parse(localStorage.getItem('sparta-records') || JSON.stringify(DEMO_RECORDS))); setLoading(false); return } const { data, error: queryError } = await supabase.from('records').select('*').order('created_at', { ascending: false }); if (queryError) setError(friendlyAuthError(queryError)); else setRecords(data || []); setLoading(false) }; load() }, [isDemo])
  async function logout() { await signOut() }
  return <main className="records-page"><header className="app-header"><Link className="brand" to="/">SPARTA<span>.</span></Link><div className="header-actions"><span>{user?.email}</span><button className="ghost-button" onClick={logout}>Sair</button></div></header><section className="records-container"><div className="page-heading"><div><div className="eyebrow">ÁREA PROTEGIDA</div><h1>Meus registros</h1><p className="muted">Consulte e organize seus registros de treino.</p></div><Link className="primary-button link-button" to="/registros/novo">+ Novo registro</Link></div>{error && <div className="server-error">{error}</div>}{loading ? <div className="page-state">Carregando registros...</div> : records.length === 0 ? <div className="empty-state">Nenhum registro cadastrado ainda.</div> : <div className="record-grid">{records.map((record) => <article className="record-card" key={record.id}><div className="record-dot" /><h2>{record.title}</h2><p>{record.description || 'Sem descrição.'}</p><small>{new Date(record.created_at || '2026-01-01T00:00:00.000Z').toLocaleDateString('pt-BR')}</small></article>)}</div>}</section></main>
}
