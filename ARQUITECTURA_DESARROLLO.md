# Documentación Técnica: Arquitectura y Desarrollo - ZT-Ecommerce (ZentrixParts)

Este documento detalla la arquitectura técnica, la estructura de componentes, las integraciones, los ambientes de ejecución y las principales decisiones de diseño adoptadas en el desarrollo de la plataforma web **ZT-Ecommerce**.

---

## 1. Arquitectura Técnica

El sistema está diseñado bajo una arquitectura de **Aplicación de Página Única (SPA)** del lado del cliente, optimizada para ofrecer velocidad de carga instantánea, interactividad fluida y una experiencia de usuario altamente responsiva.

* **Frontend Framework**: React 18+ utilizando TypeScript para garantizar el tipado estático y la robustez del código.
* **Empaquetador y Servidor de Desarrollo**: **Vite**, seleccionado por su rendimiento superior en compilación y HMR (Hot Module Replacement) frente a empaquetadores tradicionales como Webpack.
* **Estilos y Diseño UI**: CSS modular y diseño adaptativo (*Responsive Design*) optimizado para dispositivos móviles, tablets y equipos de escritorio.

---

## 2. Estructura de Componentes

La aplicación sigue un principio de diseño modular y atómico ubicado en la carpeta `src/`, estructurándose de la siguiente manera:

* **`components/landing/`**: Módulos orientados a la conversión y presentación en la página principal:
  * `Hero`: Carrusel o banner principal de bienvenida.
  * `Categories`: Tarjetas de acceso rápido a las familias de repuestos.
  * `Brands`: Carrusel o cuadrícula de marcas soportadas (Acer, Apple, Asus, Dell, HP, Lenovo).
  * `TopSales`: Listado dinámico de los componentes más vendidos.
  * `ProductCard`: Componente reutilizable para la representación visual de cada repuesto.
  * `Benefits`: Propuesta de valor y ventajas competitivas.
  * `HowToBuy`: Guía visual paso a paso para el proceso de adquisición.
* **`components/layout/`**: Elementos estructurales persistentes en toda la aplicación:
  * `Header`: Barra de navegación superior, menús desplegables y accesos directos.
  * `Footer`: Pie de página con enlaces institucionales, políticas y contacto.
* **`components/pages/`**: Vistas principales accesibles mediante enrutamiento:
  * `Home`: Vista principal de la tienda.
  * `Products`: Catálogo general con filtros avanzados.
  * `ProductDetail`: Vista detallada de especificaciones por repuesto.
  * `Contact`: Formulario de contacto y atención al cliente.
  * `TechnicalSupport`: Sección de soporte visual y guías de diagnóstico.
  * `Information/`: Subvistas para políticas de compra, métodos de pago, cobertura de envíos y guías de cotización (*HowToQuote*).
* **`components/seo/`**:
  * `SEOManager`: Módulo centralizado para la manipulación de metadatos dinámicos orientados a posicionamiento en motores de búsqueda.

---

## 3. Manejo de Datos e Integraciones

* **Capa de Datos Estáticos**: Actualmente, la aplicación opera mediante fuentes de datos locales estructuradas en `public/data/` y `src/data/`:
  * `products.json`: Base de datos de inventario con metadatos de los repuestos.
  * `categories.ts` & `heroSlides.ts`: Definiciones tipadas para categorías y elementos gráficos.
  * `top-sales.json`: Registros orientados a productos destacados.
* **Gestión de Estado**: Uso de estados locales de React (`useState`, `useEffect`) y paso de propiedades (*props*) para controlar la interactividad de la interfaz y el carrito de compras/cotizaciones.
* **Escalabilidad de Integraciones**: La arquitectura está preparada para futuras integraciones con APIs RESTful de backend para pasarelas de pago, control de inventario en tiempo real y sistemas ERP/CRM.

---

## 4. Ambientes de Ejecución

El proyecto contempla tres ambientes principales para su ciclo de vida de desarrollo:

1. **Ambiente de Desarrollo Local (`development`)**:
   * Ejecutado mediante Vite (`npm run dev`).
   * Soporte para recarga rápida en vivo (*HMR*).
2. **Ambiente de Pruebas / Staging (`preview`)**:
   * Permite validar la versión compilada localmente antes de pasar a producción (`npm run preview`).
3. **Ambiente de Producción (`production`)**:
   * Generación de paquetes optimizados y minificados (`npm run build`) listos para ser alojados en plataformas de distribución estática (Vercel, Netlify, servidores web Nginx/Apache).

---

## 5. Decisiones de Diseño

* **Enfoque Centrado en el Rendimiento (Performance First)**: Al tratarse de un catálogo con múltiples imágenes de componentes (pantallas, baterías, etc.), se priorizó la optimización de recursos estáticos y carga diferida (*lazy loading*) para evitar bloqueos en el navegador.
* **Tipado Estricto con TypeScript**: Se implementó para prevenir errores en tiempo de ejecución, asegurando que las interfaces de productos, categorías y flujos de navegación cumplan con contratos de datos claros.
* **Experiencia de Usuario Híbrida (Compra y Cotización)**: Se diseñó pensando tanto en clientes finales que compran por menor como en talleres técnicos que requieren flujos especializados de cotización masiva (*How To Quote*).