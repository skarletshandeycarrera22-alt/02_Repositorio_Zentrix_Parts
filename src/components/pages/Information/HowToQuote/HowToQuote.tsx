// import React from 'react';
import { asset } from "@/utils/assets";
import "./HowToQuote.css";

function HowToQuote() {
  return (
    <>
      <main className="htq-main-container">
        {/* Encabezado Principal */}
        <header className="htq-header">
          <h1 className="htq-title">Cómo Cotizar</h1>
          <h2 className="htq-subtitle-blue">¿Cómo solicitar una cotización?</h2>
          <p className="htq-description">
            Sigue estos 3 pasos simples para obtener una cotización rápida, precisa y con asesoría especializada para tu equipo.
          </p>
        </header>

        <div className="htq-steps-wrapper">
          {/* PASO 1 */}
          <section className="htq-card">
            <div className="htq-step-header">
              <span className="htq-step-badge">01</span>
              <div>
                <span className="htq-step-tag">CONTACTO INICIAL</span>
                <h3 className="htq-step-title">Paso 1</h3>
              </div>
            </div>

            <p className="htq-step-text">
              Contacta con nosotros a través de nuestros diversos medios, WhatsApp, Celular, formulario o correo electrónico.
            </p>

            <div className="htq-channels-grid">
              {/* WhatsApp Directo */}
              <div className="htq-channel-card">
                <div className="htq-channel-icon-box htq-icon-blue">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                </div>
                <div>
                  <span className="htq-channel-label">WhatsApp Directo</span>
                  <strong className="htq-channel-value htq-val-blue">+51 935 624 189</strong>
                </div>
              </div>

              {/* Teléfono / Central */}
              <div className="htq-channel-card">
                <div className="htq-channel-icon-box htq-icon-dark">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <span className="htq-channel-label">Teléfono / Central</span>
                  <strong className="htq-channel-value">+51 935 624 189</strong>
                </div>
              </div>

              {/* Correo Electrónico */}
              <div className="htq-channel-card">
                <div className="htq-channel-icon-box htq-icon-light-blue">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </div>
                <div>
                  <span className="htq-channel-label">Correo Electrónico</span>
                  <strong className="htq-channel-value">ventas@zentrixlatam.com</strong>
                </div>
              </div>
            </div>
          </section>

          {/* PASO 2 */}
          <section className="htq-card">
            <div className="htq-step-header">
              <span className="htq-step-badge">02</span>
              <div>
                <span className="htq-step-tag">IDENTIFICACIÓN TÉCNICA</span>
                <h3 className="htq-step-title">Paso 2</h3>
              </div>
            </div>

            <p className="htq-step-text">
              En la comunicación solicitaremos información de la pieza que requieres cambiar, principalmente el número de serie del equipo, también te asesoraremos con respecto a la pieza y a tu equipo en general para darte la mejor solución.
            </p>

            {/* Sub-tarjeta con explicación del Número de Serie */}
            <div className="htq-serial-container">
              <div className="htq-serial-header">
                <span className="htq-serial-tag">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="m4.93 4.93 4.24 4.24"/>
                    <path d="m14.83 9.17 4.24-4.24"/>
                    <path d="m14.83 14.83 4.24 4.24"/>
                    <path d="m9.17 14.83-4.24 4.24"/>
                  </svg>
                  IDENTIFICACIÓN TÉCNICA
                </span>
                <h4 className="htq-serial-title">¿Cómo identificar el NÚMERO DE SERIE (S/N) en mi equipo?</h4>
                <p className="htq-serial-desc">
                  En la parte posterior de tu laptop encontrarás un sticker o información impresa en el mismo cover con datos de tu equipo que por lo general están en el medio:
                </p>
              </div>

              <div className="htq-image-wrapper">
                <img
                  src={asset("images/HowToQuote/modelo.png")}
                  alt="Identificación del número de serie en laptop"
                  className="htq-image"
                />
              </div>

              {/* Banner informativo inferior */}
              <div className="htq-info-banner">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="htq-info-icon">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <p>
                  En el sticker encontrarás datos necesarios para poder ayudarte con más precisión, el dato que requerimos es el <strong>número de serie</strong>, siempre comienza con <span className="htq-badge-sn">S/N</span> este es un identificador alfanumérico único para cada producto.
                </p>
              </div>
            </div>
          </section>

          {/* PASO 3 */}
          <section className="htq-card">
            <div className="htq-step-header">
              <span className="htq-step-badge">03</span>
              <div>
                <span className="htq-step-tag">ENVÍO DE COTIZACIÓN</span>
                <h3 className="htq-step-title">Paso 3</h3>
              </div>
            </div>

            <p className="htq-step-text">
              Con la información y la asesoría brindada, te estaremos enviando la cotización de la pieza requerida con la información detallada del proceso de compra y las condiciones de la misma.
            </p>

            <div>
              <a
                href="https://wa.me/51935624189"
                target="_blank"
                rel="noopener noreferrer"
                className="htq-btn-action"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                <span>Iniciar Cotización por WhatsApp Ahora</span>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default HowToQuote;