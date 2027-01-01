import { Link } from "react-router-dom";
import { asset } from "@/utils/assets";
import "./ProductCard.css";

export interface Product {
  id: string;
  categoria: string;
  nombre: string;
  marca: string | null;
  descripcion: string;
  stock: string | null;
  urlProducto: string;
  cantidadImagenes: number;
  imagenes: string[];
  imagenPrincipal: string;
  precio?: number;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imagePath = product.imagenPrincipal || product.imagenes?.[0] || "";
  const imgSrc = imagePath ? asset(imagePath) : asset("placeholder.jpg");

  return (
    <Link to={`/productos/${product.id}`} className="product-card">
      {/* Contenedor de la imagen */}
      <div className="product-card-image-wrapper">
        <img
          src={imgSrc}
          alt={product.nombre}
          className="product-card-img"
          loading="lazy"
        />
      </div>

      {/* Contenido inferior */}
      <div className="product-card-content">
        {/* Código FRU / ID */}
        <span className="product-card-code">FRU: {product.id}</span>

        {/* Título del producto */}
        <h3 className="product-card-title" title={product.nombre}>
          {product.nombre}
        </h3>

        {/* Botón Ver Producto en lugar del precio */}
        <div className="product-card-action">
          <span className="btn-view-product">
            Ver Producto
            <svg
              className="btn-view-icon"
              viewBox="0 0 20 20"
              fill="currentColor"
              width="16"
              height="16"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}