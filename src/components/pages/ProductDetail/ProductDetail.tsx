import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Product } from "@/components/landing/ProductCard/ProductCard";
import { asset } from "@/utils/assets";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);

  /* =====================================================
     CARGA DEL PRODUCTO
  ===================================================== */

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);

        const res = await fetch(asset("data/products.json"));

        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`);
        }

        const data: Product[] = await res.json();

        const found = data.find(
          (item) => String(item.id) === String(id)
        );

        if (found) {
          setProduct(found);

          setSelectedImage(
            found.imagenPrincipal ||
              found.imagenes?.[0] ||
              ""
          );
        } else {
          setProduct(null);
        }
      } catch (err) {
        console.error(
          "Error al cargar el producto:",
          err
        );

        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  /* =====================================================
     SEO DINÁMICO DEL PRODUCTO
  ===================================================== */

  useEffect(() => {
    if (!product) return;

    const baseUrl =
      "https://parts.zentrixlatam.com";

    const productUrl =
      `${baseUrl}/productos/${product.id}`;

    /* -------------------------
       TITLE
    ------------------------- */

    const seoTitle =
      `${product.nombre} | Zentrix Parts Perú`;

    document.title = seoTitle;

    /* -------------------------
       DESCRIPTION
    ------------------------- */

    const cleanDescription =
      product.descripcion
        ? product.descripcion
            .replace(/\n/g, " ")
            .replace(/\s+/g, " ")
            .replace(/^- /g, "")
            .trim()
            .slice(0, 155)
        : `Encuentra ${product.nombre} en Zentrix Parts Perú. Consulta disponibilidad y compatibilidad de repuestos para laptops.`;

    let description =
      document.querySelector(
        'meta[name="description"]'
      ) as HTMLMetaElement | null;

    if (!description) {
      description =
        document.createElement("meta");

      description.name = "description";

      document.head.appendChild(
        description
      );
    }

    description.content =
      cleanDescription;

    /* -------------------------
       ROBOTS
    ------------------------- */

    let robots =
      document.querySelector(
        'meta[name="robots"]'
      ) as HTMLMetaElement | null;

    if (!robots) {
      robots =
        document.createElement("meta");

      robots.name = "robots";

      document.head.appendChild(
        robots
      );
    }

    robots.content =
      "index, follow, max-image-preview:large";

    /* -------------------------
       CANONICAL
    ------------------------- */

    let canonical =
      document.querySelector(
        'link[rel="canonical"]'
      ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical =
        document.createElement("link");

      canonical.rel = "canonical";

      document.head.appendChild(
        canonical
      );
    }

    canonical.href =
      productUrl;

    /* =====================================================
       IMAGEN PRINCIPAL
    ===================================================== */

    const mainImage =
      product.imagenPrincipal ||
      product.imagenes?.[0] ||
      "";

    const absoluteImageUrl =
      mainImage
        ? mainImage.startsWith("http")
          ? mainImage
          : `${baseUrl}${
              mainImage.startsWith("/")
                ? mainImage
                : `/${mainImage}`
            }`
        : "";

    /* =====================================================
       OPEN GRAPH
       WhatsApp / Facebook / LinkedIn
    ===================================================== */

    const setMetaProperty = (
      property: string,
      content: string
    ) => {
      let meta =
        document.querySelector(
          `meta[property="${property}"]`
        ) as HTMLMetaElement | null;

      if (!meta) {
        meta =
          document.createElement("meta");

        meta.setAttribute(
          "property",
          property
        );

        document.head.appendChild(
          meta
        );
      }

      meta.content = content;
    };

    setMetaProperty(
      "og:type",
      "product"
    );

    setMetaProperty(
      "og:title",
      seoTitle
    );

    setMetaProperty(
      "og:description",
      cleanDescription
    );

    setMetaProperty(
      "og:url",
      productUrl
    );

    setMetaProperty(
      "og:site_name",
      "Zentrix Parts"
    );

    setMetaProperty(
      "og:locale",
      "es_PE"
    );

    if (absoluteImageUrl) {
      setMetaProperty(
        "og:image",
        absoluteImageUrl
      );

      setMetaProperty(
        "og:image:alt",
        product.nombre
      );
    }

    /* =====================================================
       TWITTER / X
    ===================================================== */

    const setTwitterMeta = (
      name: string,
      content: string
    ) => {
      let meta =
        document.querySelector(
          `meta[name="${name}"]`
        ) as HTMLMetaElement | null;

      if (!meta) {
        meta =
          document.createElement("meta");

        meta.name = name;

        document.head.appendChild(
          meta
        );
      }

      meta.content = content;
    };

    setTwitterMeta(
      "twitter:card",
      "summary_large_image"
    );

    setTwitterMeta(
      "twitter:title",
      seoTitle
    );

    setTwitterMeta(
      "twitter:description",
      cleanDescription
    );

    if (absoluteImageUrl) {
      setTwitterMeta(
        "twitter:image",
        absoluteImageUrl
      );
    }

    /* =====================================================
       PRODUCT STRUCTURED DATA

       Por ahora NO publicamos Product Schema.

       Google requiere datos adicionales como:
       - offers
       - review
       - aggregateRating

       Como Zentrix Parts trabaja con cotización y no
       tenemos precios/reseñas reales para todos los
       productos, no inventamos esa información.

       Esto evita errores críticos en Search Console.
    ===================================================== */

    document
      .getElementById(
        "product-structured-data"
      )
      ?.remove();

  }, [product]);

  /* =====================================================
     ESTADOS DE CARGA
  ===================================================== */

  if (loading) {
    return (
      <div className="product-loading">
        Cargando detalles del producto...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-error">
        Producto no encontrado.
      </div>
    );
  }

  /* =====================================================
     CARACTERÍSTICAS
  ===================================================== */

  const features =
    product.descripcion
      ? product.descripcion
          .split("\n")
          .filter(
            (line) =>
              line.trim().length > 0
          )
      : [];

  /* =====================================================
     WHATSAPP
  ===================================================== */

  const handleWhatsApp = () => {
    const phoneNumber =
      "51935624189";

    const message =
      encodeURIComponent(
        `Hola Zentrix Parts, estoy interesado en el producto: ${product.nombre} (ID: ${product.id}). Cantidad: ${quantity}. Solicito cotización y disponibilidad.`
      );

    window.open(
      `https://wa.me/${phoneNumber}?text=${message}`,
      "_blank"
    );
  };

  /* =====================================================
     COPIAR ENLACE
  ===================================================== */

  const handleCopyLink = () => {
    navigator.clipboard.writeText(
      window.location.href
    );

    alert(
      "Enlace copiado al portapapeles"
    );
  };

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="product-page">

      {/* =========================
          HEADER DEL PRODUCTO
      ========================== */}

      <section className="product-hero-header">
        <div className="product-container">

          <nav className="breadcrumbs">

            <Link to="/">
              Inicio
            </Link>

            <span>/</span>

            <Link to="/productos">
              Productos
            </Link>

            <span>/</span>

            <Link to="/productos">
              {product.categoria}
            </Link>

            <span>/</span>

            <span className="current">
              {product.nombre}
            </span>

          </nav>

          <h1 className="hero-title">
            {product.nombre}
          </h1>

        </div>
      </section>

      {/* =========================
          CONTENIDO
      ========================== */}

      <main className="product-container product-main-content">

        {/* =========================
            COLUMNA IZQUIERDA
        ========================== */}

        <div className="product-left-col">

          <div className="image-viewer-card">

            <div className="main-image-container">

              <img
                src={asset(selectedImage)}
                alt={`${product.nombre} - repuesto para laptop`}
                className="main-image"
              />

            </div>

            <div className="thumbnail-list">

              {product.imagenes.map(
                (img, idx) => (

                  <button
                    key={idx}
                    type="button"
                    className={`thumbnail-btn ${
                      selectedImage === img
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setSelectedImage(img)
                    }
                    aria-label={`Ver imagen ${
                      idx + 1
                    } de ${product.nombre}`}
                  >

                    <img
                      src={asset(img)}
                      alt={`${product.nombre} - vista ${
                        idx + 1
                      }`}
                    />

                  </button>

                )
              )}

            </div>

          </div>

          {/* AVISO */}

          <div className="notice-banner">

            <span className="info-icon">
              ℹ
            </span>

            <p>
              Importante: La imagen del
              producto es referencial de alta
              fidelidad y corresponde al
              repuesto genuino compatible
              ensayado en laboratorio.
            </p>

          </div>

          {/* COMPARTIR */}

          <div className="share-section">

            <span className="share-label">
              Compartir este repuesto:
            </span>

            <div className="share-buttons">

              <button
                type="button"
                className="btn-share"
                onClick={() =>
                  window.open(
                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      window.location.href
                    )}`,
                    "_blank"
                  )
                }
              >
                FB
              </button>

              <button
                type="button"
                className="btn-share"
                onClick={() =>
                  window.open(
                    `https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `${product.nombre} - ${window.location.href}`
                    )}`,
                    "_blank"
                  )
                }
              >
                WA
              </button>

              <button
                type="button"
                className="btn-share btn-copy"
                onClick={handleCopyLink}
              >
                🔗 Copiar enlace
              </button>

            </div>

          </div>

        </div>

        {/* =========================
            COLUMNA DERECHA
        ========================== */}

        <div className="product-right-col">

          {/* BADGES */}

          <div className="badges-row">

            <span className="badge-code">
              ID / P/N: {product.id}
            </span>

            <span className="badge-serie">
              Serie: Compatible{" "}
              {product.marca ||
                "Multimarca"}
            </span>

          </div>

          {/* TÍTULO */}

          <h2 className="product-title">
            {product.nombre}
          </h2>

          <p className="product-subtitle">
            Componente garantizado para
            reemplazo técnico con calibración
            de fábrica.
          </p>

          {/* DISPONIBILIDAD */}

          <div className="product-action-box">

            <div className="action-row">

              <span
                className={`stock-badge ${
                  product.stock
                    ? "in-stock"
                    : "check-stock"
                }`}
              >
                ●{" "}
                {product.stock ||
                  "Consultar Disponibilidad"}
              </span>

            </div>

            <div className="dispatch-info">
              ● Stock disponible en Sede
              Miraflores & Despacho exprés a
              Provincias
            </div>

          </div>

          {/* CARACTERÍSTICAS */}

          <div className="features-card">

            <h3>
              Características Principales:
            </h3>

            <ul>

              {features.map(
                (item, index) => (

                  <li key={index}>

                    <span className="check-icon">
                      ✓
                    </span>

                    <span>
                      {item.replace(
                        /^- /,
                        ""
                      )}
                    </span>

                  </li>

                )
              )}

            </ul>

          </div>

          {/* ESPECIFICACIONES */}

          <div
            id="product-specs-section"
            className="spec-table"
          >

            <div className="spec-row">

              <span className="spec-name">
                Categoría
              </span>

              <span className="spec-val font-mono capitalize">
                {product.categoria}
              </span>

            </div>

            <div className="spec-row">

              <span className="spec-name">
                Marca
              </span>

              <span className="spec-val font-mono">
                {product.marca ||
                  "Genérico / OEM"}
              </span>

            </div>

            <div className="spec-row">

              <span className="spec-name">
                Condición
              </span>

              <span className="spec-val font-mono">
                Nuevo A+ Grado Técnico
              </span>

            </div>

            <div className="spec-row">

              <span className="spec-name">
                Disponibilidad
              </span>

              <span className="spec-val font-mono text-blue">
                {product.stock ||
                  "Stock Lima Inmediato"}
              </span>

            </div>

          </div>

          {/* CANTIDAD */}

          <div className="quantity-row">

            <div className="quantity-counter">

              <button
                type="button"
                onClick={() =>
                  setQuantity((q) =>
                    Math.max(1, q - 1)
                  )
                }
                aria-label="Disminuir cantidad"
              >
                -
              </button>

              <span className="qty-value">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity(
                    (q) => q + 1
                  )
                }
                aria-label="Aumentar cantidad"
              >
                +
              </button>

            </div>

            <span className="quantity-legend">
              Unidades de reemplazo por
              paquete.
            </span>

          </div>

          {/* WHATSAPP */}

          <button
            type="button"
            className="btn-whatsapp-cta"
            onClick={handleWhatsApp}
          >
            💬 COTIZAR AHORA VÍA WHATSAPP
          </button>

        </div>

      </main>

    </div>
  );
}