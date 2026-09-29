import CardModalidade from '../components/CardModalidade'
import './Modalidades.css'

const modalidades = [
  { titulo: 'Musculação', descricao: 'Treinos para ganho de força, resistência e condicionamento.', horario: 'Seg a sex · 06h às 23h', icone: '01', cor: 'red' },
  { titulo: 'Crossfit', descricao: 'Movimentos funcionais e desafios que fazem você ir além.', horario: 'Ter e qui · 19h30', icone: '02', cor: 'orange' },
  { titulo: 'Spinning', descricao: 'Energia alta, música e quilômetros para acelerar seu ritmo.', horario: 'Seg e qua · 18h30', icone: '03', cor: 'yellow' },
  { titulo: 'Zumba', descricao: 'Dança, diversão e cardio em uma aula para todos os níveis.', horario: 'Ter e qui · 20h', icone: '04', cor: 'red' },
  { titulo: 'Muay Thai', descricao: 'Técnica, disciplina e autodefesa com acompanhamento.', horario: 'Seg e qua · 19h', icone: '05', cor: 'orange' },
  { titulo: 'Pilates', descricao: 'Consciência corporal, mobilidade e fortalecimento profundo.', horario: 'Sáb · 09h30', icone: '06', cor: 'yellow' },
]

function Modalidades({ onDetails }) {
  return (
    <section className="modalities-section content-section" id="modalidades">
      <div className="section-heading section-heading-light">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> Mais movimento</p>
          <h2>Encontre sua <span>modalidade.</span></h2>
        </div>
        <p className="section-intro">Diversas formas de treinar, uma só missão: fazer você se sentir mais forte todos os dias.</p>
      </div>

      <div className="modalities-grid">
        {modalidades.map((modalidade) => (
          <CardModalidade key={modalidade.titulo} {...modalidade} onDetails={onDetails} />
        ))}
      </div>
    </section>
  )
}

export default Modalidades
