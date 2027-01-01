import { asset } from "@/utils/assets";
import "./HowToBuy.css";

const steps = [
  {
    step: "01",
    icon: asset("icons/how_to_buy/glass.png"),
    title: "1. Busca tu modelo o P/N",
    description:
      "Ingresa el modelo de tu laptop o envía una foto de la etiqueta inferior o de la pieza dañada a nuestra central técnica.",
  },
  {
    step: "02",
    icon: asset("icons/how_to_buy/check.png"),
    title: "2. Validamos compatibilidad",
    description:
      "Comprobamos pinout de pantalla, anclaje de tornillos, versión de voltaje y revisión de chasis para asegurar 0% margen de error.",
  },
  {
    step: "03",
    icon: asset("icons/how_to_buy/truck.png"),
    title: "3. Recibe en 24–48h con garantía",
    description:
      "Embalaje en bolsa electrostática ESD con recojo en tienda en Lima o despacho courier inmediato a cualquier ciudad del Perú.",
  },
];

function HowToBuy() {
  return (
    <section className="how-to-buy">
      <div className="how-to-buy-header">
        <span className="how-to-buy-tag">PROCESO SIMPLE</span>
        <h2 className="how-to-buy-title">¿Cómo comprar en ZentrixParts?</h2>
        <p className="how-to-buy-subtitle">
          Sin riesgos de incompatibilidad: verificamos cada componente antes del embalaje.
        </p>
      </div>

      <div className="how-to-buy-grid">
        {steps.map((item, index) => (
          <div key={index} className="how-to-buy-card">
            <span className="card-number">{item.step}</span>
            <div className="card-icon-wrapper">
              <img src={item.icon} alt={item.title} className="card-icon" />
            </div>
            <h3 className="card-title">{item.title}</h3>
            <p className="card-description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowToBuy;