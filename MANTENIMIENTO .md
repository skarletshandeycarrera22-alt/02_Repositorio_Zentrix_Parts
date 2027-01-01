# Manual de Mantenimiento y Operación - ZT-Ecommerce (ZentrixParts)

## 1. Introducción y Propósito

Este documento establece las directrices, rutinas de mantenimiento preventivo y correctivo, y los procedimientos operacionales necesarios para garantizar la disponibilidad, el rendimiento y la seguridad continua de la plataforma **ZT-Ecommerce (ZentrixParts)**.

## 2. Mantenimiento Preventivo

Para asegurar la estabilidad del sitio y una óptima experiencia de usuario, se recomienda realizar las siguientes revisiones periódicas:

* **Actualización de Dependencias (Mensual):**
  * Revisar las versiones de los paquetes de Node.js mediante el comando:
    ```bash
    npm outdated
    ```
  * Actualizar paquetes menores y parches de seguridad para evitar vulnerabilidades:
    ```bash
    npm update
    ```

* **Verificación de Datos Estáticos (Quincenal):**
  * Comprobar la integridad de los archivos JSON en `public/data/` (`products.json`, `top-sales.json`, etc.) para asegurar que no existan errores de sintaxis o referencias rotas en las rutas de imágenes y marcas.

* **Optimización de Activos (Trimestral):**
  * Auditar el peso de las imágenes ubicadas en `public/images/` y comprimir nuevos recursos gráficos para no afectar el rendimiento de carga de la página.

## 3. Mantenimiento Correctivo

En caso de presentarse fallas o incidencias en producción:

* **Errores en la Interfaz o Componentes de React:**
  * Revisar la consola del navegador en busca de errores de JavaScript (excepciones de tipo, componentes no definidos o props faltantes).
  * Verificar los registros de compilación (Build logs) si el error ocurre tras un despliegue.

* **Problemas con el Catálogo o Datos:**
  * Si los productos no se muestran correctamente, validar la estructura JSON en un validador en línea para detectar comillas faltantes, comas mal colocadas o llaves sin cerrar.

* **Corrección de Estilos (CSS / UI):**
  * Asegurarse de mantener la responsividad probando los cambios en diferentes resoluciones de pantalla (móvil, tablet y escritorio).

## 4. Procedimiento de Despliegue (Deploy)

Para llevar las actualizaciones del código fuente a un entorno de producción:

1. **Sincronización de Cambios:**
   Asegúrate de estar en la rama principal y tener los últimos cambios actualizados:
   ```bash
   git pull origin main
   ```

2. **Instalación Limpia:**
   ```bash
   npm install
   ```

3. **Generación de la Versión de Producción (Build):**
   Ejecuta el empaquetador para compilar los archivos estáticos optimizados:
   ```bash
   npm run build
   ```
   *Este comando genera una carpeta con los archivos minificados listos para ser servidos por un servidor web (como Nginx, Apache o plataformas de hosting estático).*

4. **Verificación Post-Despliegue:**
   * Navegar por las categorías principales, verificar la carga de productos y comprobar que los enlaces e imágenes funcionen correctamente.

## 5. Monitoreo y Respaldo

* **Respaldos (Backups):** Realizar copias de seguridad periódicas de los archivos de datos (`public/data/`) y de la configuración del proyecto, especialmente antes de realizar modificaciones masivas en el inventario o en la estructura de categorías.

* **Monitoreo de Rendimiento:** Utilizar herramientas del navegador (Lighthouse) para auditar regularmente la velocidad de carga, accesibilidad y buenas prácticas del sitio web.