import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Formulario enviado. ¡Gracias por contactarnos!");
    setFormData({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <div className="landing">
      <nav className="navbar">
        <div className="logo">MiEmpresa</div>
        <ul className="nav-links">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>

      <div className="content">
        <h1 className="title">Haz crecer tu negocio con nosotros 🚀</h1>
        <p className="subtitle">
          Déjanos tus datos y te ayudaremos a crear algo increíble.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nombre"
            placeholder="Tu nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Tu correo electrónico"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="mensaje"
            placeholder="Cuéntanos sobre tu proyecto..."
            value={formData.mensaje}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit" className="cta-button">
            Enviar mensaje
          </button>
        </form>

        <p className="footer-text">
          Te contactaremos en menos de 24 horas 💬
        </p>
      </div>
    </div>
  );
}

export default App;
