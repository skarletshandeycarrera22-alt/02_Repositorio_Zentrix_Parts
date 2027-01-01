// import React from 'react';
import './Coverage.css';

function Coverage() {
  return (
    <>
      <main className="coverage-main">
        <div className="coverage-wrapper">
          {/* Encabezado centrado */}
          <header className="coverage-header">
            <h1 className="coverage-title">Cobertura</h1>
            <p className="coverage-subtitle">
              Información general sobre el despacho y entrega de piezas y repuestos.
            </p>
          </header>

          {/* Tarjeta de información de envíos */}
          <section className="coverage-card">
            {/* Título de la tarjeta */}
            <div className="coverage-card-header">
              <svg
                className="coverage-header-icon"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2563eb"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <h2>Envíos y entregas</h2>
            </div>

            <hr className="coverage-divider" />

            {/* Lista de detalles de cobertura */}
            <div className="coverage-items-list">
              {/* Lima Metropolitana */}
              <div className="coverage-item">
                <div className="coverage-item-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <p className="coverage-item-text">
                  <strong>Lima Metropolitana:</strong> Envíos directos a nivel local o retiro previa coordinación.
                </p>
              </div>

              {/* Provincias */}
              <div className="coverage-item">
                <div className="coverage-item-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
                <p className="coverage-item-text">
                  <strong>Provincias:</strong> Mediante courier aliado (Olva, Shalom, etc.), según tiempos de cada operador.
                </p>
              </div>

              {/* Costos de envío */}
              <div className="coverage-item">
                <div className="coverage-item-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                    <line x1="8" y1="8" x2="16" y2="8" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                    <line x1="8" y1="16" x2="12" y2="16" />
                  </svg>
                </div>
                <p className="coverage-item-text">
                  <strong>Costos de envío:</strong> Corren por cuenta del cliente, salvo promociones específicas.
                </p>
              </div>
            </div>

            {/* Pie de tarjeta con botón de WhatsApp */}
            <div className="coverage-card-footer">
              <span className="coverage-footer-text">
                ¿Tienes alguna consulta puntual sobre envíos a tu destino?
              </span>
              <a
                href="https://wa.me/51935624189"
                target="_blank"
                rel="noopener noreferrer"
                className="coverage-btn-whatsapp"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span>Consultar por WhatsApp</span>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default Coverage;