export default function TarjetaDenuncia({ denuncia }) {
  const fecha = new Date(denuncia.fecha).toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <article>
      <img
        src={denuncia.imagenUrl}
        alt="Foto del bache"
      />
      <div>
        <p>{denuncia.descripcion}</p>
        <p>
          <strong>Dirección:</strong> {denuncia.direccion}
        </p>
        <p>
          <small>{fecha}</small>
        </p>
      </div>
    </article>
  )
}
