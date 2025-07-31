import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav style={{ padding: '1rem', background: '#282c34'}}>
            <Link to="/" style={{ marginRight: '1rem', color: '#fff'}}>
                Inicio
            </Link>
            <Link to="/about" style={{ color: '#fff'}}>
                Acerca de
            </Link>
        </nav>
    )
}