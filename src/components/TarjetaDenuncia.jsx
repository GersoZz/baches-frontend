export default function TarjetaDenuncia({ denuncia }) {
  const fecha = new Date(denuncia.fecha).toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <article>
      {denuncia.imageUrl && (
        <img src={denuncia.imageUrl} alt="Foto del bache" />
      )}
      <div className="card-body">
        <strong>{denuncia.titulo}</strong>
        <p>{denuncia.descripcion}</p>
        <p><span>Ubicación: </span>{denuncia.ubicacion}</p>
        <small>{fecha}</small>
      </div>
    </article>
  )
}
