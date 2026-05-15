import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

export default function FormularioBache() {
  const [form, setForm] = useState({
    titulo: '',
    descripcion: '',
    ubicacion: '',
    imageUrl: '',
  })
  const [estado, setEstado] = useState(null) // null | 'cargando' | 'ok' | 'error'

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setEstado('cargando')

    try {
      const res = await fetch(`${API_URL}/api/baches`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const json = await res.json()

      if (!res.ok || !json.success) throw new Error(json.data?.message)

      setEstado('ok')
      setForm({ titulo: '', descripcion: '', ubicacion: '', imageUrl: '' })
    } catch {
      setEstado('error')
    }
  }

  return (
    <section>
      <h1>Reportar Bache</h1>

      {estado === 'ok' && <p>Denuncia enviada correctamente.</p>}
      {estado === 'error' && <p>Ocurrió un error. Intenta de nuevo.</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="titulo">Título</label>
          <input
            id="titulo"
            type="text"
            name="titulo"
            value={form.titulo}
            onChange={handleChange}
            placeholder="Ej: Bache en Av. España"
            required
          />
        </div>

        <div>
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            placeholder="Describe el estado del bache..."
            required
          />
        </div>

        <div>
          <label htmlFor="ubicacion">Ubicación</label>
          <input
            id="ubicacion"
            type="text"
            name="ubicacion"
            value={form.ubicacion}
            onChange={handleChange}
            placeholder="Ej: Av. España 1500, Breña"
            required
          />
        </div>

        <div>
          <label htmlFor="imageUrl">URL de imagen</label>
          <input
            id="imageUrl"
            type="url"
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="https://ejemplo.com/foto.jpg"
          />
        </div>

        <button type="submit" disabled={estado === 'cargando'}>
          {estado === 'cargando' ? 'Enviando...' : 'Enviar Denuncia'}
        </button>
      </form>
    </section>
  )
}
