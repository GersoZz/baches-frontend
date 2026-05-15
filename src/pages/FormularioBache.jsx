import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

export default function FormularioBache() {
  const [form, setForm] = useState({
    titulo: '',
    descripcion: '',
    ubicacion: '',
    imagen: null,
  })
  const [estado, setEstado] = useState(null) // null | 'cargando' | 'ok' | 'error'

  function handleChange(e) {
    const { name, value, files } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setEstado('cargando')

    const formData = new FormData()
    formData.append('titulo', form.titulo)
    formData.append('descripcion', form.descripcion)
    formData.append('ubicacion', form.ubicacion)
    if (form.imagen) {
      formData.append('imagen', form.imagen)
    }

    try {
      const res = await fetch(`${API_URL}/api/baches`, {
        method: 'POST',
        body: formData,
        // Sin Content-Type: el navegador lo setea con el boundary correcto
      })

      const json = await res.json()

      if (!res.ok || !json.success) throw new Error(json.data?.message)

      setEstado('ok')
      setForm({ titulo: '', descripcion: '', ubicacion: '', imagen: null })
      e.target.reset()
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
          <label htmlFor="imagen">Fotografía (opcional)</label>
          <input
            id="imagen"
            type="file"
            name="imagen"
            accept="image/*"
            onChange={handleChange}
          />
        </div>

        <button type="submit" disabled={estado === 'cargando'}>
          {estado === 'cargando' ? 'Enviando...' : 'Enviar Denuncia'}
        </button>
      </form>
    </section>
  )
}
