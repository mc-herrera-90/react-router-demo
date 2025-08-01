import { useSearchParams, Link } from 'react-router-dom'

export default function Services() {
    const servicios = [
        { nombre: 'diseño web', emoji: '🎨', tipo: 'web', descripcion: 'Diseño moderno y responsivo para tu sitio.' },
        { nombre: 'ecommerce', emoji: '🛒', tipo: 'ecommerce', descripcion: 'Tiendas online eficientes y seguras.' },
        { nombre: 'seo', emoji: '🚀', tipo: 'seo', descripcion: 'Optimización para motores de búsqueda.' },

        { nombre: 'landing page', emoji: '📄', tipo: 'web', descripcion: 'Páginas de aterrizaje que convierten.' },
        { nombre: 'carrito avanzado', emoji: '🧾', tipo: 'ecommerce', descripcion: 'Funcionalidades personalizadas para tu tienda.' },
        { nombre: 'auditoría SEO', emoji: '🔍', tipo: 'seo', descripcion: 'Diagnóstico completo de tu posicionamiento.' },
        { nombre: 'branding', emoji: '💼', tipo: 'web', descripcion: 'Construye una imagen profesional para tu marca.' },
        { nombre: 'pasarela de pago', emoji: '💳', tipo: 'ecommerce', descripcion: 'Integración con medios de pago populares.' }
    ];

    const [searchParams, setSearchParams] = useSearchParams();
    const filtro = searchParams.get("tipo")

    // Si hay filtro, aplicalo
    const serviciosFiltrados = filtro
        ? servicios.filter(s => s.tipo === filtro)
        : servicios

    return (
        <section style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem' }}>Nuestros Servicios</h2>

            <div style={{ margin: '1rem 0' }}>
                <button onClick={() => setSearchParams({ tipo: 'web' })}>Web</button>{' '}
                <button onClick={() => setSearchParams({ tipo: 'ecommerce' })}>Ecommerce</button>{' '}
                <button onClick={() => setSearchParams({ tipo: 'seo' })}>SEO</button>{' '}
                <button onClick={() => setSearchParams({})}>Todos</button>
            </div>

            <div style={{ marginTop: '2rem' }}>
                {serviciosFiltrados.map(servicio => (
                    <div key={servicio.nombre} style={{ display: 'inline-block', margin: '1rem' }}>
                        <div style={{ fontSize: '2rem' }}>{servicio.emoji}</div>
                        <h3>{servicio.nombre.toUpperCase()}</h3>
                        <Link to={`/services/${servicio.nombre}`}>Ver más</Link>
                    </div>
                ))}
            </div>
        </section>
    )
}
