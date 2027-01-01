// import React from 'react';
import './PaymentMethods.css';

function PaymentMethods() {
  return (
    <>
      <main className="pm-main-container">
        {/* Encabezado */}
        <header className="pm-header">
          <h1 className="pm-title">Medios de Pago</h1>
          <p className="pm-subtitle">
            Métodos de pago oficiales y opciones de facturación para compras y cotizaciones en ZentrixParts.
          </p>
        </header>

        {/* Contenedor en dos columnas */}
        <div className="pm-grid">
          {/* Columna Izquierda: Medios de pago */}
          <section className="pm-card">
            <div className="pm-card-top">
              <div className="pm-icon-badge">
                {/* Ícono Billetera */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="6" width="20" height="12" rx="2"/>
                  <path d="M16 12h.01"/>
                </svg>
              </div>
              <div>
                <h2 className="pm-section-title">Te ofrecemos los siguientes medios de pago</h2>
                <p className="pm-section-sub">Procesamiento directo para clientes B2C, B2B y sector público</p>
              </div>
            </div>

            {/* NUEVO BLOQUE: Tarjetas de crédito y débito */}
            <div className="pm-subcard">
              <div className="pm-subcard-title-row">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                <h3>Tarjetas de débito y crédito</h3>
              </div>
              <p className="pm-subcard-text">
                Aceptamos todas las tarjetas de crédito y débito mediante pasarela de pago segura y enlaces directos de cobro.
              </p>

              <div className="pm-banks-grid">
                <div className="pm-bank-box">
                  <div>
                    <strong>Todas las Tarjetas</strong>
                    <small>Visa, Mastercard, Amex, Diners</small>
                  </div>
                  <svg className="pm-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Bloque: Transferencia bancaria (Solo Interbank) */}
            <div className="pm-subcard">
              <div className="pm-subcard-title-row">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="2" y1="22" x2="22" y2="22"/>
                  <line x1="6" y1="18" x2="6" y2="11"/>
                  <line x1="10" y1="18" x2="10" y2="11"/>
                  <line x1="14" y1="18" x2="14" y2="11"/>
                  <line x1="18" y1="18" x2="18" y2="11"/>
                  <polygon points="12 2 20 7 4 7"/>
                </svg>
                <h3>Transferencia bancaria a cuentas autorizadas</h3>
              </div>
              <p className="pm-subcard-text">
                Depósitos y transferencias interbancarias inmediatas en Soles (PEN) y Dólares (USD). Emisión de comprobante contra confirmación en línea.
              </p>

              <div className="pm-banks-grid">
                <div className="pm-bank-box">
                  <div>
                    <strong>Interbank</strong>
                    <small>Empresarial</small>
                  </div>
                  <svg className="pm-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Bloque: Billeteras digitales con placeholders de QR */}
            <div className="pm-subcard">
              <div className="pm-subcard-title-row">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                </svg>
                <h3>Billeteras digitales</h3>
              </div>
              <p className="pm-subcard-text">
                Liquidación instantánea para compras rápidas de consumibles, cargadores y repuestos de entrega express.
              </p>

              <div className="pm-wallets-grid">
                {/* Tarjeta Yape */}
                <div className="pm-wallet-card">
                  <div className="pm-wallet-header">
                    <div className="pm-wallet-info">
                      <span className="pm-dot pm-dot-purple"></span>
                      <strong>Yape</strong>
                    </div>
                    <span className="pm-tag">+51 935 624 189</span>
                  </div>
                </div>

                {/* Tarjeta Plin */}
                <div className="pm-wallet-card">
                  <div className="pm-wallet-header">
                    <div className="pm-wallet-info">
                      <span className="pm-dot pm-dot-cyan"></span>
                      <strong>Plin</strong>
                    </div>
                    <span className="pm-tag">+51 935 624 189</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Columna Derecha: Facturación */}
          <section className="pm-card">
            <div className="pm-card-top">
              <div className="pm-icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/>
                  <line x1="8" y1="8" x2="16" y2="8"/>
                  <line x1="8" y1="12" x2="16" y2="12"/>
                  <line x1="8" y1="16" x2="12" y2="16"/>
                </svg>
              </div>
              <div>
                <h2 className="pm-section-title">Facturación</h2>
                <p className="pm-section-sub">Comprobantes autorizados por SUNAT</p>
              </div>
            </div>

            <div className="pm-subcard">
              <div className="pm-subcard-title-row">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
                <h3>Emisión Electrónica</h3>
              </div>
              <p className="pm-subcard-text">
                Se emiten boletas o facturas electrónicas válidas para crédito fiscal y sustento de garantías de hardware con despacho en Lima y provincias.
              </p>
            </div>

            <div className="pm-reqs-section">
              <span className="pm-reqs-label">DATOS REQUERIDOS AL COMPRAR</span>
              <p className="pm-reqs-desc">
                El cliente debe proporcionar con precisión la siguiente información para el procesamiento inmediato del comprobante:
              </p>

              <div className="pm-reqs-list">
                <div className="pm-req-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <polyline points="16 11 18 13 22 9"/>
                  </svg>
                  <div>
                    <strong>Razón Social o Nombre Completo</strong>
                    <small>Persona natural o jurídica</small>
                  </div>
                </div>

                <div className="pm-req-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                  <div>
                    <strong>RUC / DNI</strong>
                    <small>RUC activo y habido para facturas</small>
                  </div>
                </div>

                <div className="pm-req-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <div>
                    <strong>Dirección Fiscal</strong>
                    <small>Incluyendo distrito y departamento</small>
                  </div>
                </div>

                <div className="pm-req-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  <div>
                    <strong>Correo Electrónico</strong>
                    <small>Para envío automático de XML y PDF</small>
                  </div>
                </div>
              </div>

              <div className="pm-validation-box">
                <span>RUC: 20616416643</span>
                <strong>ZENTRIXPARTS S.A.C.</strong>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default PaymentMethods;