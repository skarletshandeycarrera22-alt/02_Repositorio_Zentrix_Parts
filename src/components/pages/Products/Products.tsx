import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@/components/landing/ProductCard/ProductCard";
import { asset } from "@/utils/assets";
import "./Products.css";

// Mapeo entre las categorías del JSON y los nombres visibles
const CATEGORY_MAP: { key: string; label: string }[] = [
  { key: "all", label: "Todas las partes" },
  { key: "pantallas", label: "Pantallas LCD & OLED" },
  { key: "bateria", label: "Baterías OEM" },
  { key: "teclado", label: "Teclados en Español" },
  { key: "covers", label: "Carcasas, Biseles & Covers" },
  { key: "bisagras", label: "Bisagras & Cables Flex eDP" },
  { key: "cargador", label: "Cargadores & Adaptadores GaN" },
  { key: "tarjetas", label: "Placas Madre & Módulos" },
];

const BRANDS = [
  { key: "Lenovo", label: "Lenovo (ThinkPad/IdeaPad)" },
  { key: "HP", label: "HP (ProBook/Spectre/Victus)" },
  { key: "DELL", label: "Dell (XPS/Latitude/Inspiron)" },
  { key: "ASUS", label: "ASUS (ZenBook/ROG/TUF)" },
];

export default function Products() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Estados de filtros
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedConnector, setSelectedConnector] = useState<string | null>(
    null
  );

  // Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch(asset("data/products.json"));
        const data: Product[] = await res.json();

        // Cargar los productos directamente sin agregar precios
        setAllProducts(data);
      } catch (err) {
        console.error("Error cargando productos:", err);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // Manejador de marcas
  const handleBrandChange = (brandKey: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brandKey)
        ? prev.filter((b) => b !== brandKey)
        : [...prev, brandKey]
    );

    setCurrentPage(1);
  };

  // Limpiar filtros
  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedBrands([]);
    setSelectedConnector(null);
    setCurrentPage(1);
  };

  // Conteo dinámico de productos por categoría
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: allProducts.length,
    };

    allProducts.forEach((p) => {
      counts[p.categoria] = (counts[p.categoria] || 0) + 1;
    });

    return counts;
  }, [allProducts]);

  // Conteo de marcas
  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    allProducts.forEach((p) => {
      const b = (p.marca || "").toUpperCase();

      if (b.includes("LENOVO")) {
        counts["Lenovo"] = (counts["Lenovo"] || 0) + 1;
      }

      if (b.includes("HP")) {
        counts["HP"] = (counts["HP"] || 0) + 1;
      }

      if (b.includes("DELL")) {
        counts["DELL"] = (counts["DELL"] || 0) + 1;
      }

      if (b.includes("ASUS")) {
        counts["ASUS"] = (counts["ASUS"] || 0) + 1;
      }
    });

    return counts;
  }, [allProducts]);

  // Filtrado de productos
  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      // Filtro por texto / ID / modelo
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();

        const matchName = p.nombre.toLowerCase().includes(q);
        const matchId = String(p.id).toLowerCase().includes(q);
        const matchDesc = p.descripcion.toLowerCase().includes(q);

        if (!matchName && !matchId && !matchDesc) {
          return false;
        }
      }

      // Filtro por categoría
      if (
        selectedCategory !== "all" &&
        p.categoria !== selectedCategory
      ) {
        return false;
      }

      // Filtro por marcas seleccionadas
      if (selectedBrands.length > 0) {
        const productBrand = (p.marca || "").toUpperCase();

        const matches = selectedBrands.some((b) =>
          productBrand.includes(b.toUpperCase())
        );

        if (!matches) {
          return false;
        }
      }

      // Filtro por conector eDP
      if (selectedConnector) {
        const desc = p.descripcion.toLowerCase();

        if (!desc.includes(selectedConnector.toLowerCase())) {
          return false;
        }
      }

      return true;
    });
  }, [
    allProducts,
    searchQuery,
    selectedCategory,
    selectedBrands,
    selectedConnector,
  ]);

  // Paginación
  const totalPages =
    Math.ceil(filteredProducts.length / itemsPerPage) || 1;

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const startItem =
    filteredProducts.length === 0
      ? 0
      : (currentPage - 1) * itemsPerPage + 1;

  const endItem = Math.min(
    currentPage * itemsPerPage,
    filteredProducts.length
  );

  return (
    <div className="catalog-wrapper">
      {/* Encabezado superior */}
      <div className="catalog-header-container">
        <h1 className="catalog-title">Productos</h1>

        <div className="catalog-subinfo">
          <span className="category-meta">
            {
              CATEGORY_MAP.find(
                (c) => c.key === selectedCategory
              )?.label
            }{" "}
            / {filteredProducts.length} items
          </span>

          <span className="guarantee-meta">
            🛡 Garantía escrita 6 a 12 meses • Envíos express Lima y Provincias
          </span>
        </div>
      </div>

      <div className="catalog-layout">
        {/* ===================== SIDEBAR DE FILTROS ===================== */}
        <aside className="filters-sidebar">
          {/* Buscador */}
          <div className="search-box">
            <span className="search-icon">🔍</span>

            <input
              type="text"
              placeholder="Buscar modelo o P/N..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Categorías */}
          <div className="filter-group">
            <h3 className="filter-title">
              CATEGORÍAS DE HARDWARE
            </h3>

            <ul className="category-list">
              {CATEGORY_MAP.map((cat) => {
                const count = categoryCounts[cat.key] || 0;
                const isActive = selectedCategory === cat.key;

                return (
                  <li
                    key={cat.key}
                    className={`products-category-item ${
                      isActive ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelectedCategory(cat.key);
                      setCurrentPage(1);
                    }}
                  >
                    <span className="products-cat-name">
                      {isActive && (
                        <span className="products-cat-indicator">
                          ▪
                        </span>
                      )}

                      {cat.label}
                    </span>

                    <span className="products-cat-count">
                      ({count})
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Marca de Laptop */}
          <div className="filter-group">
            <div className="filter-collapsible-title">
              <span>Marca de Laptop</span>
              <span className="arrow-icon">⌃</span>
            </div>

            <div className="checkbox-list">
              {BRANDS.map((brand) => {
                const count = brandCounts[brand.key] || 0;
                const checked = selectedBrands.includes(
                  brand.key
                );

                return (
                  <label
                    key={brand.key}
                    className="checkbox-label"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        handleBrandChange(brand.key)
                      }
                    />

                    <span className="brand-text">
                      {brand.label}
                    </span>

                    <span className="count-tag">
                      ({count})
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Conector eDP */}
          <div className="filter-group">
            <div className="filter-collapsible-title">
              <span>Conector eDP</span>
              <span className="arrow-icon">⌃</span>
            </div>

            <div className="connector-buttons">
              <button
                type="button"
                className={`connector-btn ${
                  selectedConnector === "30 pines"
                    ? "active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedConnector((prev) =>
                    prev === "30 pines"
                      ? null
                      : "30 pines"
                  );

                  setCurrentPage(1);
                }}
              >
                30-Pin
                <br />
                <span>eDP</span>
              </button>

              <button
                type="button"
                className={`connector-btn ${
                  selectedConnector === "40 pines"
                    ? "active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedConnector((prev) =>
                    prev === "40 pines"
                      ? null
                      : "40 pines"
                  );

                  setCurrentPage(1);
                }}
              >
                40-Pin
                <br />
                <span>Touch/144Hz</span>
              </button>
            </div>
          </div>

          {/* Botón Limpiar Filtros */}
          <button
            type="button"
            className="btn-clear-filters"
            onClick={handleClearFilters}
          >
            Limpiar Filtros
          </button>
        </aside>

        {/* ===================== ÁREA DE RESULTADOS ===================== */}
        <section className="catalog-main">
          {/* Barra superior de resultados */}
          <div className="catalog-toolbar">
            <span className="results-counter">
              Mostrando {startItem}-{endItem} de{" "}
              {filteredProducts.length} repuestos
            </span>
          </div>

          {/* Grid de Productos */}
          {loading ? (
            <div className="catalog-loading">
              Cargando repuestos...
            </div>
          ) : currentProducts.length === 0 ? (
            <div className="catalog-empty">
              No se encontraron repuestos con los filtros
              seleccionados.
            </div>
          ) : (
            <div className="catalog-grid">
              {currentProducts.map((p) => {
                const img =
                  p.imagenPrincipal ||
                  p.imagenes?.[0] ||
                  "/placeholder.jpg";

                return (
                  <div
                    key={p.id}
                    className="catalog-card"
                  >
                    {/* Imagen */}
                    <Link
                      to={`/productos/${p.id}`}
                      className="catalog-card-image-wrap"
                    >
                      <img
                        src={asset(img)}
                        alt={p.nombre}
                        loading="lazy"
                      />
                    </Link>

                    {/* Nombre */}
                    <Link
                      to={`/productos/${p.id}`}
                      className="catalog-card-title"
                      title={p.nombre}
                    >
                      {p.nombre}
                    </Link>

                    {/* Botón Ver Producto */}
                    <div className="catalog-card-footer">
                      <Link
                        to={`/productos/${p.id}`}
                        className="btn-ver-producto"
                      >
                        Ver Producto
                        <svg
                          className="btn-view-icon"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          width="16"
                          height="16"
                          aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                        clipRule="evenodd"
                      />
                        </svg>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Paginación */}
          {totalPages > 1 && (
            <div className="catalog-pagination">
              <span className="pagination-info">
                Página {currentPage} de {totalPages}
              </span>

              <div className="pagination-buttons">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((p) =>
                      Math.max(1, p - 1)
                    )
                  }
                  className="page-nav-btn"
                >
                  Anterior
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, i) => i + 1
                ).map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`page-num-btn ${
                      currentPage === num
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setCurrentPage(num)
                    }
                  >
                    {num}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={
                    currentPage === totalPages
                  }
                  onClick={() =>
                    setCurrentPage((p) =>
                      Math.min(totalPages, p + 1)
                    )
                  }
                  className="page-nav-btn"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}