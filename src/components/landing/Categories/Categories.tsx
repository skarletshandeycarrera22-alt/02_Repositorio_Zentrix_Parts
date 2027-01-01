import { Link } from "react-router-dom";
import "./Categories.css";
import { CATEGORIES } from "@/data/categories";

function Categories() {
  return (
    <section className="categories" id="productos">
      <div className="categories-card">

        {/* Cabecera horizontal */}
        <div className="categories-header">
          <div className="header-text">
            <h2>Máxima Calidad. Precios Directos.</h2>

            <p>
              Inspeccionamos y certificamos cada componente de reemplazo.
              Ahorro y garantía directa.
            </p>
          </div>

          <Link to="/productos" className="view-all-link">
            Ver todas las categorías <span>&gt;</span>
          </Link>
        </div>

        {/* Banner + Categorías */}
        <div className="categories-content">

          {/* Banner */}
          <Link to="/productos" className="promo-banner">
            <span className="promo-tag">
              ZENTRIX OUTLET
            </span>

            <div className="promo-text">
              <h3>Open-box</h3>

              <p>
                Grado A+ con hasta 40% de descuento
              </p>
            </div>
          </Link>

          {/* Categorías */}
          <div className="categories-list">
            {CATEGORIES.map((category) => (
              <Link
                key={category.name}
                to="/productos"
                className="category-item"
              >
                <div className="category-circle">
                  <img
                    src={category.icon}
                    alt={category.name}
                    draggable="false"
                  />
                </div>

                <span className="category-title">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Categories;