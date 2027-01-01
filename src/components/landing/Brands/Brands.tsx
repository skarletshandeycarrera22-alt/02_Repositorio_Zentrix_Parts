import { asset } from "@/utils/assets";
import "./Brands.css";

const BRANDS = [
  {
    name: "Lenovo",
    logo: asset("images/brands/lenovo.svg"),
  },
  {
    name: "HP",
    logo: asset("images/brands/hp.svg"),
  },
  {
    name: "Dell",
    logo: asset("images/brands/dell.svg"),
  },
  {
    name: "ASUS",
    logo: asset("images/brands/asus.svg"),
  },
  {
    name: "Acer",
    logo: asset("images/brands/acer.svg"),
  },
  {
    name: "Apple",
    logo: asset("images/brands/apple.svg"),
  },
];

function Brands() {
  return (
    <section className="brands">

      <div className="brands-container">

        <div className="brands-header">
          <span className="brands-label">
            MARCAS DE CONFIANZA
          </span>

          <h2>
            Trabajamos con las principales marcas
          </h2>

          <p>
            Encuentra repuestos compatibles con las marcas
            líderes del mercado.
          </p>
        </div>

        <div className="brands-list">

          {BRANDS.map((brand) => (
            <div
                key={brand.name}
                className="brand-item"
                    >
                <img
                src={brand.logo}
                alt={brand.name}
                />
            </div>
            ))}

        </div>

      </div>

    </section>
  );
}

export default Brands;