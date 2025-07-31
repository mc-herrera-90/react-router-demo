export default function Footer() {
    const styles = {
        footer: {
            marginTop: '2rem',
            padding: '1rem',
            background: '#20232a',
            textAlign: 'center',
        },
        text: {
            color: '#fff',
            fontSize: '0.9rem'
        }
    }    
    return (
        <footer style={styles.footer}>
            <p style={styles.text}>© {new Date().getFullYear()} Mi sitio Web. Todos los derechos reservados.</p>
        </footer>
    )
}