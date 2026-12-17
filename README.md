# Café Origen: motor de analítica

Motor de línea de comandos para resumir ventas, reconocer clientes recurrentes y sugerir productos para campañas comerciales. Incluye datos de muestra del Día 1 y un generador pseudoaleatorio reproducible para probar volúmenes mayores.

## Requisitos

- Node.js 18 o posterior.
- No requiere paquetes externos ni instalación de dependencias.

## Ejecución

Desde la raíz del repositorio:

```bash
# Clonar y entrar al repositorio (solo la primera vez)
git clone https://github.com/SaloSalami/cafe-origen-analitica.git
cd cafe-origen-analitica

# Reporte con las 12 ventas reales del Día 1
node src/reporte.js

# Reporte con 100.000 ventas generadas
node src/reporte.js 100000
```

El reporte muestra resumen de ventas, ciudades, productos, ventas por fecha, clientes recurrentes, producto estrella por ciudad, combo de regalo, cliente para cupón y mejor semana de septiembre. Si se omite el número, usa los datos del Día 1.

## Preguntas que responde

- ¿Cuánto se vendió y cuántas unidades se registraron?
- ¿Qué ciudades y productos aportaron más ventas?
- ¿Quiénes son clientes recurrentes y quién podría recibir un cupón?
- ¿Qué producto lidera en cada ciudad?
- ¿Qué combo suma exactamente $87.000 y cuál es la mejor semana?

## Verificaciones y rendimiento

```bash
node src/verificar.js
node src/verificar_recurrentes.js
node src/verificar_regalos.js
node src/verificar_ventana.js
node src/verificar_pares.js

# Compara el reporte inicial con la versión final en 10.000 y 100.000 ventas
node src/medir_versiones.js
```

Las ventas generadas usan una secuencia pseudoaleatoria fija para que los resultados y mediciones se puedan repetir. El reporte procesa 100.000 ventas en menos de cinco segundos en las mediciones locales; los detalles y complejidades están en [RENDIMIENTO.md](RENDIMIENTO.md).

## Estructura del proyecto

| Ruta | Contenido |
|---|---|
| `src/analitica.js` | Funciones de análisis y sus versiones optimizadas. |
| `src/datos.js` | Muestra de 12 ventas del Día 1. |
| `src/catalogo.js` | Productos y precios para las campañas de regalo. |
| `src/generador.js` | Generación reproducible de ventas de prueba. |
| `src/reporte.js` | Reporte final v1.0. |
| `src/reporte_v01.js` | Adaptador del reporte inicial para la comparación de rendimiento. |
| `src/verificar*.js` | Verificaciones funcionales por tema. |
| `src/medir*.js` | Mediciones de rendimiento y complejidad. |
| `bitacora.md` | Método de resolución, ejemplos, trazas y cierre de los MiniRetos. |
| `RENDIMIENTO.md` | Complejidades y comparación v0.1/v1.0. |
