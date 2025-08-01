import { useParams } from 'react-router-dom'
import servicios from '../data/servicios.json'

export default function ServiceDetail () {
  const { name } = useParams();
  const servicio = servicios[name];

  if (!servicio) return <p>Servicio no encontrado.</p>

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      <h2>{servicio.titulo}</h2>
      <p>{servicio.descripcion}</p>
      <h3>Beneficios: </h3>
      <ul>
        {servicio.beneficios.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
