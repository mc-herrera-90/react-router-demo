import { Link } from "react-router-dom";

export default function Home() {
    return (
        <main style={{padding: '2rem'}}>
            <h1>Bienvenido a mi aplicación</h1>
            <p>Esta es la página de inicio.</p>
            <p>
                ¿Quienes conocernos mejor?{' '}
                <Link to="/about">Haz clic aquí para ir a Acerca de</Link>
            </p>
        </main>
    )
}