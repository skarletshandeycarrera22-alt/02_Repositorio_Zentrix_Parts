# Documentación de Flujos del Sistema - ZT-Ecommerce (ZentrixParts)

Este documento describe detalladamente los flujos principales del sistema, los procesos operativos de usuario y la interacción de los componentes dentro de la plataforma **ZT-Ecommerce**.

---

## 1. Flujo de Navegación y Descubrimiento de Productos

El proceso mediante el cual un usuario (cliente final o técnico de reparación) encuentra un repuesto específico para su equipo sigue estos pasos:

1. **Ingreso a la Plataforma**: El usuario accede a la página principal (`Home`), donde el sistema carga de forma asíncrona los datos iniciales desde los archivos estáticos (`heroSlides.ts`, `categories.ts`, `top-sales.json`).
2. **Selección de Criterio de Búsqueda**: El usuario puede optar por:
   * **Búsqueda por texto libre**: Ingresando palabras clave (ej. "pantalla Lenovo ThinkPad") en el buscador integrado.
   * **Navegación por categorías**: Seleccionando familias de componentes específicos (*Pantallas, Baterías, Cargadores, Teclados, Bisagras, Covers*).
   * **Filtro por marca**: Filtrando por fabricantes principales (*Acer, Apple, Asus, Dell, HP, Lenovo*).
3. **Visualización del Catálogo (`Products`)**: El sistema filtra la base de datos de productos (`products.json`) y muestra una cuadrícula con tarjetas interactivas (`ProductCard`).
4. **Detalle del Producto (`ProductDetail`)**: Al hacer clic en un repuesto, se despliega la información técnica detallada, imágenes de alta resolución, compatibilidad de modelos y estado del stock.

---

## 2. Flujo de Cotización y Compra

Dado que ZentrixParts atiende tanto a clientes individuales como a talleres técnicos que requieren repuestos por volumen, el flujo comercial contempla opciones de compra directa y cotización:

```mermaid
sequenceDiagram
    participant User as Usuario / Técnico
    participant Catalog as Catálogo / Detalle
    participant Cart as Carrito / Módulo de Cotización
    participant Support as Soporte / WhatsApp / Contacto

    User->>Catalog: Selecciona repuesto y cantidad
    Catalog->>Cart: Agrega producto al carrito o lista de cotización
    alt Compra Directa
        Cart->>Cart: Revisa métodos de pago y dirección de envío
        Cart->>User: Finaliza orden o simula transacción
    else Cotización para Taller / Mayorista
        Cart->>User: Genera solicitud de presupuesto (Guía How To Quote)
        User->>Support: Envía listado de piezas requeridas para validación de stock
    end
```

1. **Adición al Carrito**: El usuario acumula los repuestos necesarios.
2. **Validación de Compatibilidad**: A través de las guías de soporte técnico o imágenes de referencia, el usuario valida que el repuesto corresponda físicamente al modelo de su portátil.
3. **Selección de Modalidad**:
   * **Proceso de Pago**: Consulta los métodos de pago disponibles y políticas de envío (`PaymentMethods`, `Coverage`).
   * **Proceso de Cotización (`HowToQuote`)**: Si requiere múltiples componentes, sigue las pautas para enviar un requerimiento formal al equipo comercial o técnico.

---

## 3. Flujo de Soporte Técnico y Diagnóstico

Para asistir a los usuarios que tienen dudas sobre qué pieza elegir o cómo solucionar un problema de hardware básico:

1. **Acceso a Soporte**: El usuario navega a la sección de **TechnicalSupport**.
2. **Consulta de Guías Visuales**: El sistema presenta imágenes de referencia (ej. `imagen1.png`, `imagen2.png`) orientadas a la identificación de fallas comunes (baterías agotadas, pantallas dañadas, problemas con bisagras).
3. **Atención Asistida**: En caso de requerir ayuda especializada, el usuario utiliza los canales de contacto directos integrados en la plataforma para comunicarse con un asesor técnico de ZentrixParts.

---

## 4. Procesos e Integraciones Técnicas

* **Carga de Datos Iniciales (Client-Side Hydration)**: Al iniciar la aplicación React, los componentes consumen catálogos locales en formato JSON y TypeScript, simulando peticiones de API de manera eficiente y sin latencia de servidor.
* **Optimización de Activos Multimedia**: Las imágenes de productos, logotipos e iconos se cargan de forma estática desde la carpeta `public/`, garantizando tiempos de renderizado óptimos gestionados por Vite.
* **Gestión de Enrutamiento (Routing)**: El sistema gestiona las transiciones entre la Landing Page, Catálogos, Detalles de Producto y Páginas de Información de manera fluida en el lado del cliente.