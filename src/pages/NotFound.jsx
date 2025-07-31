import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <main style={{ padding: '2rem', textAlign: 'center'}}>
            <h1>404</h1>
            <p>La página que buscas no existe.</p>
            <Link to="/">Volver al inicio</Link>
        </main>
    )
}