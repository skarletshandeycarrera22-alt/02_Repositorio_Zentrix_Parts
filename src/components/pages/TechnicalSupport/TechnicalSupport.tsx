// import React from 'react';
import { asset } from "@/utils/assets";
import './TechnicalSupport.css';

function TechnicalSupport() {
  return (
    <>
      <main className="ts-main-container">
        {/* ================= HERO SECTION ================= */}
        <section className="ts-hero-grid">
          <div className="ts-hero-content">
            <h1 className="ts-hero-title">
              Soporte Técnico Profesional para Laptops
            </h1>
            <p className="ts-hero-desc">
              En ZentrixParts nos especializamos en el diagnóstico, mantenimiento y reparación de laptops de todas las marcas. Servicios técnicos rápidos, confiables y con garantía.
            </p>

            <div className="ts-hero-actions">
              <a
                href="https://wa.me/51935624189"
                target="_blank"
                rel="noopener noreferrer"
                className="ts-btn-primary"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <span>Contáctanos por WhatsApp</span>
              </a>

              <a href="#servicios" className="ts-btn-secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
                <span>Nuestros Servicios</span>
              </a>
            </div>
          </div>

          <div className="ts-hero-image-box">
            {/* Imagen principal del técnico */}
            <img
              src={asset("images/TechnicalSupport/imagen1.png")}
              alt="Soporte Técnico Especializado en Laptops"
              className="ts-rounded-image"
            />
          </div>
        </section>

        {/* ================= NUESTROS SERVICIOS ================= */}
        <section id="servicios" className="ts-services-section">
          <header className="ts-section-header">
            <span className="ts-section-badge">ATENCIÓN CONFIABLE</span>
            <h2 className="ts-section-title">Nuestros Servicios</h2>
            <p className="ts-section-subtitle">
              Soluciones integrales de hardware y software para el óptimo funcionamiento de tu equipo portátil.
            </p>
          </header>

          <div className="ts-services-grid">
            {/* Card 1 */}
            <article className="ts-service-card">
              <div className="ts-service-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3v18h18"/>
                  <path d="m19 9-5 5-4-4-3 3"/>
                </svg>
              </div>
              <h3 className="ts-service-title">Diagnóstico Completo</h3>
              <p className="ts-service-text">
                Identificamos fallas de hardware y software con precisión antes de cualquier reparación.
              </p>
            </article>

            {/* Card 2 */}
            <article className="ts-service-card">
              <div className="ts-service-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                </svg>
              </div>
              <h3 className="ts-service-title">Mantenimiento Preventivo y Correctivo</h3>
              <p className="ts-service-text">
                Limpieza interna, cambio de pasta térmica, revisión de ventiladores y componentes críticos para prevenir el sobrecalentamiento.
              </p>
            </article>

            {/* Card 3 */}
            <article className="ts-service-card">
              <div className="ts-service-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
                  <line x1="6" y1="6" x2="6.01" y2="6"/>
                  <line x1="6" y1="18" x2="6.01" y2="18"/>
                </svg>
              </div>
              <h3 className="ts-service-title">Reparación de Componentes</h3>
              <p className="ts-service-text">
                Sustitución de pantallas, baterías, teclados, bisagras, tarjetas y conectores de alimentación.
              </p>
            </article>

            {/* Card 4 */}
            <article className="ts-service-card">
              <div className="ts-service-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              </div>
              <h3 className="ts-service-title">Optimización de Sistema</h3>
              <p className="ts-service-text">
                Instalación de sistemas operativos, eliminación de virus, copias de seguridad y configuración de software.
              </p>
            </article>
          </div>
        </section>

        {/* ================= BENEFICIOS DE SOPORTE TÉCNICO ================= */}
        <section className="ts-benefits-grid">
          <div className="ts-benefits-image-box">
            {/* Imagen del taller con la laptop desarmada */}
            <img
              src={asset("images/TechnicalSupport/imagen2.png")}
              alt="Taller de reparación y diagnóstico de laptops"
              className="ts-rounded-image"
            />
          </div>

          <div className="ts-benefits-content">
            <span className="ts-section-badge">VENTAJAS DEL TALLER</span>
            <h2 className="ts-benefits-title">Beneficios de Nuestro Soporte Técnico</h2>
            <p className="ts-benefits-desc">
              Servicio confiable, atención transparente y repuestos con garantía certificada.
            </p>

            <div className="ts-benefits-list">
              {/* Item 1 */}
              <div className="ts-benefit-item">
                <div className="ts-benefit-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <span>Diagnóstico rápido</span>
              </div>

              {/* Item 2 */}
              <div className="ts-benefit-item">
                <div className="ts-benefit-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <polyline points="16 11 18 13 22 9"/>
                  </svg>
                </div>
                <span>Técnicos certificados y experimentados</span>
              </div>

              {/* Item 3 */}
              <div className="ts-benefit-item">
                <div className="ts-benefit-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <polyline points="9 12 11 14 15 10"/>
                  </svg>
                </div>
                <span>Garantía en cada servicio</span>
              </div>

              {/* Item 4 */}
              <div className="ts-benefit-item">
                <div className="ts-benefit-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </div>
                <span>Repuestos 100% garantizados en stock</span>
              </div>

              {/* Item 5 */}
              <div className="ts-benefit-item">
                <div className="ts-benefit-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                  </svg>
                </div>
                <span>Cotización clara y sin sorpresas</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default TechnicalSupport;