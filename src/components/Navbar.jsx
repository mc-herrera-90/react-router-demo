import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav style={{ padding: '1rem', background: '#282c34'}}>
            <Link to="/" style={{ marginRight: '1rem', color: '#fff'}}>
                Inicio
            </Link>
            <Link to="/services" style={{ marginRight: '1rem', color: '#fff'}}>
                Servicios
            </Link>
            <Link to="/about" style={{ marginRight: '1rem', color: '#fff'}}>
                Acerca de
            </Link>
            <Link to="/contact" style={{ color: '#fff'}}>
                Contacto
            </Link>
        </nav>
    )
}