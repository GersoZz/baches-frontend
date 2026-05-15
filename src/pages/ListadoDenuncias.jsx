import { mockDenuncias } from '../data/mockDenuncias'
import TarjetaDenuncia from '../components/TarjetaDenuncia'

export default function ListadoDenuncias() {
  const denuncias = mockDenuncias

  return (
    <section>
      <h1>Denuncias Registradas</h1>
      {denuncias.length === 0 ? (
        <p>No hay denuncias registradas aún.</p>
      ) : (
        <div>
          {denuncias.map(d => (
            <TarjetaDenuncia key={d._id} denuncia={d} />
          ))}
        </div>
      )}
    </section>
  )
}
