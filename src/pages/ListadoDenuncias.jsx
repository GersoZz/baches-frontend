import { useState, useEffect } from 'react'
import TarjetaDenuncia from '../components/TarjetaDenuncia'

const API_URL = import.meta.env.VITE_API_URL

export default function ListadoDenuncias() {
  const [denuncias, setDenuncias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`${API_URL}/api/baches`)
      .then(res => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(json => {
        if (!json.success) throw new Error()
        setDenuncias(json.data)
      })
      .catch(() => setError(true))
      .finally(() => setCargando(false))
  }, [])

  if (cargando) return <p className="estado-msg">Cargando denuncias...</p>
  if (error) return <p className="estado-msg">Error al cargar las denuncias.</p>

  return (
    <section>
      <h1>Denuncias Registradas</h1>
      {denuncias.length === 0 ? (
        <p className="estado-msg">No hay denuncias registradas aún.</p>
      ) : (
        <div className="cards">
          {denuncias.map(d => (
            <TarjetaDenuncia key={d._id} denuncia={d} />
          ))}
        </div>
      )}
    </section>
  )
}
