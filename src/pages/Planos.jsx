import CardPlano from '../components/CardPlano'
import './Planos.css'

const planos = [
  {
    titulo: 'Plano Básico',
    preco: 'R$ 79,90',
    periodo: 'por mês',
    numero: '01',
    descricao: 'Uma base sólida para começar sua jornada com consistência.',
    beneficios: ['Acesso à musculação', 'Avaliação física inicial', 'Treinos personalizados'],
  },
  {
    titulo: 'Plano Premium',
    preco: 'R$ 119,90',
    periodo: 'por mês',
    numero: '02',
    descricao: 'Para quem quer treinar com liberdade e evoluir mais rápido.',
    beneficios: ['Acesso à musculação', 'Aulas coletivas', 'Avaliação física', 'Área de recuperação'],
    destaque: true,
  },
  {
    titulo: 'Plano Anual',
    preco: 'R$ 999,90',
    periodo: 'à vista no ano',
    numero: '03',
    descricao: 'Mais economia para manter o foco durante todo o ano.',
    beneficios: ['Todos os benefícios Premium', 'Economia de 30%', 'Consultoria mensal'],
  },
]

function Planos({ onChoose }) {
  return (
    <section className="plans-section content-section" id="planos">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> Escolha seu ritmo</p>
          <h2>Planos para cada <span>objetivo.</span></h2>
        </div>
        <p className="section-intro">Comece com o que faz sentido hoje. Evolua quando quiser. O importante é não parar.</p>
      </div>

      <div className="plans-grid">
        {planos.map((plano) => (
          <CardPlano key={plano.titulo} {...plano} onChoose={onChoose} />
        ))}
      </div>
    </section>
  )
}

export default Planos
