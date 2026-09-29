import CardPlano from '../components/CardPlano'
import './Planos.css'

const planos = [
  {
    titulo: 'Plano Básico',
    preco: 'R$ 79,90',
    periodo: 'por mês',
    beneficios: ['Acesso à musculação', 'Avaliação física inicial', 'Treinos personalizados'],
  },
  {
    titulo: 'Plano Premium',
    preco: 'R$ 119,90',
    periodo: 'por mês',
    beneficios: ['Acesso à musculação', 'Aulas coletivas', 'Avaliação física', 'Área de recuperação'],
    destaque: true,
  },
  {
    titulo: 'Plano Anual',
    preco: 'R$ 999,90',
    periodo: 'à vista no ano',
    beneficios: ['Todos os benefícios Premium', 'Economia de 30%', 'Consultoria mensal'],
  },
]

function Planos({ isLightMode, onChoose }) {
  return (
    <main className={`plans-page${isLightMode ? ' light-mode' : ''}`}>
      <div className="plans-grid">
        {planos.map((plano) => (
          <CardPlano key={plano.titulo} {...plano} onChoose={onChoose} />
        ))}
      </div>
    </main>
  )
}

export default Planos
