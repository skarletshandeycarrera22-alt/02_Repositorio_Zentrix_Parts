import { useEffect, useState, useRef } from "react";
import { asset } from "@/utils/assets";
import "./TopSales.css";
import ProductCard, {
  type Product,
} from "@/components/landing/ProductCard/ProductCard";

interface TopSale {
  id: string;
  cantidadVendida: number;
}

function TopSales() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadTopSales() {
      try {
        const [salesResponse, productsResponse] = await Promise.all([
          fetch(asset("data/top-sales.json")),
          fetch(asset("data/products.json")),
        ]);

        if (!salesResponse.ok) {
          throw new Error(
            `No se pudo cargar top-sales.json: ${salesResponse.status}`
          );
        }

        if (!productsResponse.ok) {
          throw new Error(
            `No se pudo cargar products.json: ${productsResponse.status}`
          );
        }

        const sales: TopSale[] = await salesResponse.json();
        const allProducts: Product[] = await productsResponse.json();

        const topProducts = sales
          .sort((a, b) => b.cantidadVendida - a.cantidadVendida)
          .slice(0, 3)
          .map((sale) =>
            allProducts.find((product) => String(product.id) === String(sale.id))
          )
          .filter((product): product is Product => product !== undefined);

        setProducts(topProducts);
      } catch (error) {
        console.error("Error cargando TopSales:", error);
      }
    }

    loadTopSales();
  }, []);

  // Detecta qué producto está centrado en el scroll móvil
  const handleScroll = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, clientWidth } = carouselRef.current;
    if (clientWidth > 0) {
      const index = Math.round(scrollLeft / clientWidth);
      setActiveIndex(index);
    }
  };

  // Permite desplazarse haciendo clic en los puntos (dots)
  const scrollToIndex = (index: number) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollTo({
      left: index * carouselRef.current.clientWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <section className="top-sales">
      <div className="top-sales-header">
        <div>
          <h2>Top ventas</h2>
          <p>Repuestos más buscados y vendidos en las últimas 24 horas</p>
        </div>
      </div>

      {/* Contenedor principal que se vuelve carrusel en móvil */}
      <div
        className="top-sales-grid"
        ref={carouselRef}
        onScroll={handleScroll}
      >
        {products.map((product) => (
          <div key={product.id} className="top-sales-item">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Indicadores visibles sólo en pantallas móviles */}
      {products.length > 1 && (
        <div className="top-sales-dots">
          {products.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`top-sales-dot ${activeIndex === index ? "active" : ""}`}
              onClick={() => scrollToIndex(index)}
              aria-label={`Ir al producto ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TopSales;