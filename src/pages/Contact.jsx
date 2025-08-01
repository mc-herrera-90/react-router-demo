import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Contact(){
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nombre: '',
        email: '',
        mensaje: ''
    })

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit  = (e) => {
        e.preventDefault();

        if (form.nombre && form.email && form.mensaje) {
            console.log("Formulario enviado: ", form);

            // Redirigir al usuario a la página de agradecimiento
            navigate('/thanks')
        } else {
            alert('Por favor completa todos los campos');
        }
    }

    return (
        <section>
            <h1>Contacto</h1>
            <form onSubmit={handleSubmit}>
                <div style={{marginBottom: '1rem'}}>
                    <label>Nombre</label><br/>
                    <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange} 
                    />
                </div>
                <div style={{marginBottom: '1rem'}}>
                    <label>Email:</label><br/>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                    />
                </div>
                <div style={{marginBottom: '1rem'}}>
                    <label>Mensaje:</label><br/>
                    <textarea 
                        name="mensaje"
                        value={form.mensaje}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Enviar</button>
            </form>
        </section>
    )
}