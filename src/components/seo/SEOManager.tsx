import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE_URL = "https://parts.zentrixlatam.com";

type SEOConfig = {
  title: string;
  description: string;
};

const seoPages: Record<string, SEOConfig> = {
  "/": {
    title: "Repuestos para Laptops en Perú | Zentrix Parts",
    description:
      "Compra repuestos para laptops en Perú: pantallas, baterías, teclados, bisagras, cargadores, coolers, carcasas, memorias RAM, SSD y más.",
  },

  "/productos": {
    title: "Repuestos y Componentes para Laptops | Zentrix Parts Perú",
    description:
      "Encuentra repuestos para laptops Lenovo, HP, Dell, ASUS, Acer y otras marcas. Baterías, pantallas, teclados, carcasas, cargadores y más.",
  },

  "/soporte-tecnico": {
    title: "Soporte Técnico para Laptops en Lima | Zentrix Parts",
    description:
      "Servicio técnico para laptops, diagnóstico, reparación, mantenimiento y cambio de repuestos en Lima. Atención de Zentrix Parts.",
  },

  "/como-cotizar": {
    title: "Cómo Cotizar Repuestos para Laptop | Zentrix Parts",
    description:
      "Conoce cómo solicitar una cotización de repuestos para laptops y equipos de cómputo en Zentrix Parts.",
  },

  "/politica-compra": {
    title: "Política de Compra | Zentrix Parts",
    description:
      "Consulta las condiciones y políticas de compra de repuestos y componentes tecnológicos en Zentrix Parts.",
  },

  "/cobertura": {
    title: "Cobertura y Envíos de Repuestos | Zentrix Parts Perú",
    description:
      "Conoce nuestra cobertura de atención y despacho de repuestos para laptops en Lima y otras ciudades del Perú.",
  },

  "/medios-pago": {
    title: "Medios de Pago | Zentrix Parts",
    description:
      "Consulta los medios de pago disponibles para comprar y cotizar repuestos para laptops en Zentrix Parts.",
  },

  "/contacto": {
    title: "Contacto | Zentrix Parts Perú",
    description:
      "Contacta con Zentrix Parts para consultar disponibilidad, compatibilidad y cotizaciones de repuestos para laptops.",
  },
};

export default function SEOManager() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    /*
     * Los productos manejan su propio SEO
     * desde ProductDetail.tsx
     */
    if (path.startsWith("/productos/")) {
      return;
    }

    const seo = seoPages[path];

    if (!seo) {
      return;
    }

    const canonicalUrl =
      path === "/"
        ? `${BASE_URL}/`
        : `${BASE_URL}${path}`;

    // TITLE
    document.title = seo.title;

    // DESCRIPTION
    let description = document.querySelector(
      'meta[name="description"]'
    ) as HTMLMetaElement | null;

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content = seo.description;

    // ROBOTS
    let robots = document.querySelector(
      'meta[name="robots"]'
    ) as HTMLMetaElement | null;

    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }

    robots.content =
      "index, follow, max-image-preview:large";

    // CANONICAL
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    // OPEN GRAPH
    const setMetaProperty = (
      property: string,
      content: string
    ) => {
      let meta = document.querySelector(
        `meta[property="${property}"]`
      ) as HTMLMetaElement | null;

      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", property);
        document.head.appendChild(meta);
      }

      meta.content = content;
    };

    setMetaProperty("og:type", "website");
    setMetaProperty("og:title", seo.title);
    setMetaProperty("og:description", seo.description);
    setMetaProperty("og:url", canonicalUrl);
    setMetaProperty("og:site_name", "Zentrix Parts");
    setMetaProperty("og:locale", "es_PE");

    // TWITTER
    const setTwitterMeta = (
      name: string,
      content: string
    ) => {
      let meta = document.querySelector(
        `meta[name="${name}"]`
      ) as HTMLMetaElement | null;

      if (!meta) {
        meta = document.createElement("meta");
        meta.name = name;
        document.head.appendChild(meta);
      }

      meta.content = content;
    };

    setTwitterMeta(
      "twitter:card",
      "summary_large_image"
    );

    setTwitterMeta(
      "twitter:title",
      seo.title
    );

    setTwitterMeta(
      "twitter:description",
      seo.description
    );

    /*
     * Si venimos de una ficha de producto,
     * eliminamos su Schema Product.
     */
    document
      .getElementById("product-structured-data")
      ?.remove();

  }, [location.pathname]);

  return null;
}