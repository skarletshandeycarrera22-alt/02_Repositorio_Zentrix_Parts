import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    consulta: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Ocultar mensajes anteriores cuando el usuario vuelve a escribir
    if (status !== 'idle') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setStatus('loading');
    setErrorMessage('');

    // NÚMERO DE WHATSAPP DE LA EMPRESA
    const whatsappNumber = '51935624189';
    // ============================================================
    const message = `Hola, deseo realizar una consulta.

*Nombre:* ${formData.nombre}
*Correo:* ${formData.correo}
*Teléfono:* ${formData.telefono}

*Consulta:*
${formData.consulta}`;

    const encodedMessage = encodeURIComponent(message);

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setStatus('success');

    // Limpiar formulario
    setFormData({
      nombre: '',
      correo: '',
      telefono: '',
      consulta: '',
    });
  };

  return (
    <main className="contact-main-container">
      {/* Encabezado principal */}
      <header className="contact-header">
        <h1 className="contact-page-title">Contáctanos</h1>

        <p className="contact-page-subtitle">
          Escríbenos para cotizaciones de repuestos, consultas técnicas
          sobre compatibilidad o atención en nuestro laboratorio.
        </p>
      </header>

      {/* Sección del Formulario */}
      <section className="contact-form-section">
        <span className="contact-section-label">Contacto</span>

        <h2 className="contact-section-title">
          DÉJANOS TUS CONSULTAS
        </h2>

        <form onSubmit={handleSubmit} className="contact-form">

          {/* Nombre */}
          <div className="contact-field-group">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              className="contact-input"
            />
          </div>

          {/* Correo */}
          <div className="contact-field-group">
            <input
              type="email"
              name="correo"
              placeholder="Correo"
              value={formData.correo}
              onChange={handleChange}
              className="contact-input"
            />
          </div>

          {/* Teléfono */}
          <div className="contact-field-group">
            <input
              type="tel"
              name="telefono"
              placeholder="Teléfono"
              value={formData.telefono}
              onChange={handleChange}
              required
              className="contact-input"
            />
          </div>

          {/* Consulta */}
          <div className="contact-field-group">
            <textarea
              name="consulta"
              placeholder="Consulta"
              rows={5}
              value={formData.consulta}
              onChange={handleChange}
              required
              className="contact-textarea"
            />
          </div>

          {/* Mensaje de éxito */}
          {status === 'success' && (
            <div className="contact-alert success">
              ¡Listo! Se abrió WhatsApp con los datos de tu consulta.
            </div>
          )}

          {/* Mensaje de error */}
          {status === 'error' && (
            <div className="contact-alert error">
              {errorMessage ||
                'Ocurrió un error al procesar tu solicitud. Por favor intenta de nuevo.'}
            </div>
          )}

          {/* Botón */}
          <div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="contact-submit-btn"
            >
              {status === 'loading' ? 'ABRIENDO...' : 'ENVIAR'}
            </button>
          </div>

        </form>
      </section>
    </main>
  );
}

export default Contact;