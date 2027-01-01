# Zentrix Parts

**Zentrix Parts** es una plataforma web orientada al comercio electrónico, especializada en la venta de componentes, accesorios y productos tecnológicos para computadoras.

El proyecto busca ofrecer una experiencia de navegación intuitiva, facilitando la exploración del catálogo de productos, la consulta de características y la búsqueda de artículos mediante categorías y marcas.

### 1. Características principales

- Catálogo de productos tecnológicos.
- Navegación por categorías.
- Exploración de marcas.
- Fichas de detalle de productos.
- Sección de productos destacados y más vendidos.
- Diseño web adaptable a diferentes dispositivos.
- Interfaz organizada para facilitar la experiencia de compra.

### Tecnologías utilizadas

- React
- TypeScript
- Vite
- HTML5
- CSS3
- React Router

### 2. Objetivo del proyecto

Desarrollar una plataforma web comercial que facilite la presentación y consulta de productos tecnológicos, proporcionando una estructura escalable y mantenible.

**Proyecto desarrollado como parte del ecosistema Zentrix Latam.**

---

## 3. Requisitos del Sistema
Para la ejecución, pruebas y desarrollo local del proyecto, asegúrate de tener instalado:
* **Node.js**: Versión 16.x o superior.
* **npm** (Gestor de paquetes de Node) o **yarn**.
* Un navegador web moderno (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).

---

## 4. Estructura del Repositorio
El repositorio se divide en la aplicación web estructurada con tecnologías modernas (React + TypeScript / Vite):
```text
ZT-Ecommerce-main/
└── Web/
    └── ZentrixParts/
        ├── public/
        │   ├── data/           # Archivos JSON y TypeScript con datos estáticos (productos, categorías, etc.)
        │   ├── images/         # Recursos gráficos, marcas, categorías y soporte técnico
        │   └── logos/          # Logotipos institucionales
        ├── src/
        │   ├── components/     # Componentes modulares (Landing, Layout, Pages, SEO)
        │   ├── data/           # Definiciones de datos y estados iniciales
        │   ├── App.tsx         # Componente raíz de enrutamiento y estructura
        │   └── main.tsx        # Punto de entrada de React
        ├── package.json        # Dependencias y scripts de ejecución
        └── vite.config.ts      # Configuración del empaquetador Vite
```

---

## 5. Instalación paso a paso

1. **Clonar o descomprimir** el archivo fuente en tu directorio de trabajo local.
2. Navegar hacia la carpeta del proyecto web:
   ```bash
   cd ZT-Ecommerce-main/Web/ZentrixParts
   ```
3. Instalar las dependencias del proyecto ejecutando:
   ```bash
   npm install
   ```

---

## 6. Configuración del Entorno
* **Fuentes de Datos Locales**: La aplicación consume catálogos directamente desde archivos estáticos ubicados en `public/data/` (`products.json`, `categories.ts`, `heroSlides.ts`, `top-sales.json`). No requiere una base de datos externa obligatoria para su ejecución inicial en desarrollo.
* **Variables de Entorno**: Si se integran pasarelas de pago o APIs de terceros en el futuro, se deberá configurar un archivo `.env` basado en el entorno de Vite (`VITE_API_URL`, etc.).

---

## 7. Ejecución y Comandos Útiles

* **Modo Desarrollo (Servidor Local con recarga en vivo):**
  ```bash
  npm run dev
  ```
  *La aplicación suele ejecutarse en `http://localhost:5173`.*

* **Compilación para Producción (Build):**
  ```bash
  npm run build
  ```
  *Genera los archivos estáticos optimizados en la carpeta `dist/` listos para ser desplegados en servidores web (Vercel, Netlify, Nginx, etc.).*

* **Vista Previa de Producción:**
  ```bash
  npm run preview
  ```

---

## 8. Arquitectura y Componentes Principales
* **Landing Page**: Secciones de bienvenida (`Hero`), marcas compatibles (`Brands`), categorías destacadas (`Categories`), ventajas competitivas (`Benefits`), productos principales y más vendidos (`TopSales`, `ProductCard`).
* **Páginas de Información**: Guías de compra (`HowToBuy`), políticas de compra (`PurchasePolicy`), métodos de pago (`PaymentMethods`), cobertura de envíos (`Coverage`) y soporte técnico (`TechnicalSupport`).
* **Gestión SEO**: Implementación de componentes dedicados (`SEOManager`) para la optimización de metadatos en motores de búsqueda.
