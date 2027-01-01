// import React from 'react';
import './PurchasePolicy.css';

function PurchasePolicy() {
  return (
    <>
      <main className="pp-main-container">
        {/* Encabezado Principal */}
        <header className="pp-header">
          <h1 className="pp-title">Políticas de Compra</h1>
          <p className="pp-subtitle">
            Términos y condiciones claras para garantizar una compra segura, transparente y respaldada en ZentrixParts.
          </p>
        </header>

        {/* Grilla 3x2 de Políticas */}
        <div className="pp-grid">
          
          {/* Card 1: Disponibilidad de Productos */}
          <article className="pp-card">
            <div className="pp-card-header">
              <div className="pp-icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
              </div>
              <span className="pp-ref-badge">REF: 01-STK</span>
            </div>

            <div className="pp-card-body">
              <span className="pp-section-label">SECCIÓN 01</span>
              <h2 className="pp-card-title">Disponibilidad de Productos</h2>

              <div className="pp-content-box">
                <svg className="pp-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <p>
                  Todos los productos y repuestos ofrecidos están estrictamente sujetos a disponibilidad de stock en nuestro almacén central o tránsito aduanero.
                </p>
              </div>
            </div>

            <footer className="pp-card-footer">
              <div className="pp-footer-left">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10"/>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                </svg>
                <span>Validación en tiempo real</span>
              </div>
              <span className="pp-footer-right">Verificado OEM</span>
            </footer>
          </article>

          {/* Card 2: Precios y Cotizaciones */}
          <article className="pp-card">
            <div className="pp-card-header">
              <div className="pp-icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
              </div>
              <span className="pp-ref-badge">REF: 02-PRC</span>
            </div>

            <div className="pp-card-body">
              <span className="pp-section-label">SECCIÓN 02</span>
              <h2 className="pp-card-title">Precios y Cotizaciones</h2>

              <div className="pp-content-box">
                <svg className="pp-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <line x1="6" y1="12" x2="18" y2="12"/>
                </svg>
                <p>
                  Los precios incluyen IGV y están expresados en moneda nacional Soles (PEN).
                </p>
              </div>

              <div className="pp-content-box">
                <svg className="pp-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <p>
                  Las cotizaciones técnicas emitidas tienen una vigencia estricta de <a href="#!">7 días calendario</a>.
                </p>
              </div>

              <div className="pp-content-box">
                <svg className="pp-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10"/>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                </svg>
                <p>
                  ZentrixParts se reserva el derecho de modificar precios sin previo aviso, salvo en cotizaciones confirmadas y vigentes.
                </p>
              </div>
            </div>

            <footer className="pp-card-footer">
              <div className="pp-footer-left">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <span>Fijación garantizada 7d</span>
              </div>
              <span className="pp-footer-right">Sunat Facturación</span>
            </footer>
          </article>

          {/* Card 3: Pedidos y Confirmación */}
          <article className="pp-card">
            <div className="pp-card-header">
              <div className="pp-icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11l3 3L22 4"/>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                </svg>
              </div>
              <span className="pp-ref-badge">REF: 03-ORD</span>
            </div>

            <div className="pp-card-body">
              <span className="pp-section-label">SECCIÓN 03</span>
              <h2 className="pp-card-title">Pedidos y Confirmación</h2>

              <div className="pp-content-box">
                <svg className="pp-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
                <p>
                  Todo pedido debe realizarse vía correo formal, WhatsApp corporativo (<strong>+51 998 113 815</strong>) o formulario oficial web.
                </p>
              </div>

              <div className="pp-content-box">
                <svg className="pp-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="13 17 18 12 13 7"/>
                  <polyline points="6 17 11 12 6 7"/>
                </svg>
                <p>
                  La confirmación y despacho del pedido se procesará inmediatamente después de validada la liquidación o abono bancario correspondiente.
                </p>
              </div>
            </div>

            <footer className="pp-card-footer">
              <div className="pp-footer-left">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>Confirmación Digital</span>
              </div>
              <span className="pp-footer-right">Trazabilidad B2B</span>
            </footer>
          </article>

          {/* Card 4: Garantía de Productos */}
          <article className="pp-card">
            <div className="pp-card-header">
              <div className="pp-icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <span className="pp-ref-badge">REF: 04-WRT</span>
            </div>

            <div className="pp-card-body">
              <span className="pp-section-label">SECCIÓN 04</span>
              <h2 className="pp-card-title">Garantía de Productos</h2>

              <div className="pp-content-box">
                <svg className="pp-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <p>
                  Todas las piezas cuentan con respaldo directo según fabricante (de 6 a 12 meses según la tipología del componente).
                </p>
              </div>

              <div className="pp-content-box">
                <svg className="pp-box-icon pp-warning-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <p>
                  La garantía aplica estrictamente frente a fallas de fábrica. No cubre siniestros por manipulación indebida, cortos por polaridad errónea o instalación forzada fuera de taller homologado.
                </p>
              </div>
            </div>

            <footer className="pp-card-footer">
              <div className="pp-footer-left">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 11 12 14 22 4"/>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                </svg>
                <span>Sello de Indeleble</span>
              </div>
              <span className="pp-footer-right">Laboratorio OEM</span>
            </footer>
          </article>

          {/* Card 5: Devoluciones y Cambios */}
          <article className="pp-card">
            <div className="pp-card-header">
              <div className="pp-icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <span className="pp-ref-badge">REF: 05-RTN</span>
            </div>

            <div className="pp-card-body">
              <span className="pp-section-label">SECCIÓN 05</span>
              <h2 className="pp-card-title">Devoluciones y Cambios</h2>

              <div className="pp-content-box">
                <svg className="pp-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13" rx="2"/>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
                <p>
                  Los gastos de envío derivados de devoluciones corren por cuenta del cliente, salvo en aquellos casos donde el error de despacho o compatibilidad sea directamente atribuible a ZentrixParts.
                </p>
              </div>
            </div>

            <footer className="pp-card-footer">
              <div className="pp-footer-left">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 3h5v5"/>
                  <path d="M4 20L21 3"/>
                  <path d="M21 16v5h-5"/>
                  <path d="M15 15l6 6"/>
                  <path d="M4 4l5 5"/>
                </svg>
                <span>Retorno Auditado</span>
              </div>
              <span className="pp-footer-right">Inspección Previa</span>
            </footer>
          </article>

          {/* Card 6: Atención al Cliente y Taller */}
          <article className="pp-card">
            <div className="pp-card-header">
              <div className="pp-icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
              </div>
              <span className="pp-ref-badge">REF: 06-LAB</span>
            </div>

            <div className="pp-card-body">
              <span className="pp-section-label">SECCIÓN 06</span>
              <h2 className="pp-card-title">Atención al Cliente y Taller</h2>

              <div className="pp-schedule-box">
                <span>Lunes a Viernes</span>
                <strong>09:00 AM - 06:00 PM</strong>
              </div>

              <div className="pp-schedule-box">
                <span>Sábados</span>
                <strong>09:00 AM - 01:30 PM</strong>
              </div>

              <p className="pp-footer-note">
                Nuestro equipo comercial y técnico ofrece asesoramiento especializado, diagnóstico electrónico y soporte en laboratorio.
              </p>
            </div>

            <footer className="pp-card-footer">
              <div className="pp-footer-left">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>Horario Continuo</span>
              </div>
              <span className="pp-footer-right">Sede Central Lima</span>
            </footer>
          </article>

        </div>
      </main>
    </>
  );
}

export default PurchasePolicy;