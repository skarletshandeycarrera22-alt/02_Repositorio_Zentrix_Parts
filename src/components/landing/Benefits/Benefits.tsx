import "./Benefits.css";
import TopSales from "@/components/landing/TopSales/TopSales";

function Benefits() {
  const whatsappUrl = "https://wa.me/51935624189?text=Deseo%20cotizar%20y%20reclamar%20el%2010%25%20de%20descuento";

  return (
    <section className="sales-section-wrapper">
      <div className="sales-container">

        {/* COLUMNA IZQUIERDA: Beneficio */}
        <aside className="sales-benefit-card">
          <div className="benefit-badge-tag">
            <span className="green-dot">•</span>
            BENEFICIO EXCLUSIVO POR CONTACTO
          </div>

          <h2 className="benefit-headline">
            Obtén hasta 10% OFF o Delivery Prioritario hoy.
          </h2>

          <p className="benefit-subtext">
            Cotiza directamente con un asesor técnico comercial y recibe un
            descuento inmediato en repuestos seleccionados o despacho
            preferente sin intermediarios.
          </p>

          <div className="benefit-ctas">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp-action"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>

              Reclamar 10% por WhatsApp
            </a>

            <a
              href="tel:+51935624189"
              className="btn-call-action"
            >
              📞 Llamar a Ventas
            </a>
          </div>

          {/* Soporte técnico */}
          <div className="support-mini-box">
            <div className="agent-avatar-icon">
              🎧
            </div>

            <div className="support-info-text">
              <div className="support-top-row">
                <span className="agent-title">
                  Mesa de Asesoría Tech
                </span>

                <span className="online-tag">
                  ONLINE
                </span>
              </div>

              <span className="response-time">
                Respuesta promedio: &lt; 5 min
              </span>
            </div>

            <div className="support-phone-col">
              <span className="small-label">
                WhatsApp directo
              </span>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="phone-number"
              >
                +51 935 624 189
              </a>
            </div>
          </div>

          {/* Cupón */}
          <div className="coupon-gradient-card">
            <div className="coupon-header-row">
              <div className="coupon-title">
                <span className="coupon-icon">
                  ⚙️
                </span>

                <span>
                  Cupón: <strong>ZENTRIX10</strong>
                </span>
              </div>

              <span className="coupon-discount-tag">
                10% OFF
              </span>
            </div>

            <p className="coupon-description">
              Válido en tu primera cotización directa al escribir por
              WhatsApp o llamada. Stock y confirmación de compatibilidad
              al instante.
            </p>
          </div>
        </aside>

        {/* COLUMNA DERECHA: Top ventas */}
        <div className="sales-products-area">
          <TopSales />
        </div>

      </div>
    </section>
  );
}

export default Benefits;