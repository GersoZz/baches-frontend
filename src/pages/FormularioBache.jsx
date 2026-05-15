import { useState } from 'react'

export default function FormularioBache() {
  const [form, setForm] = useState({
    descripcion: '',
    direccion: '',
    imagen: null,
  })

  function handleChange(e) {
    const { name, value, files } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log('Datos del formulario:', form)
  }

  return (
    <section>
      <h1>Reportar Bache</h1>
      <form onSubmit={handleSubmit}>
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
          <label htmlFor="direccion">Dirección</label>
          <input
            id="direccion"
            type="text"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            placeholder="Ej: Av. Siempre Viva 742"
            required
          />
        </div>

        <div>
          <label htmlFor="imagen">Fotografía</label>
          <input
            id="imagen"
            type="file"
            name="imagen"
            accept="image/*"
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Enviar Denuncia</button>
      </form>
    </section>
  )
}
