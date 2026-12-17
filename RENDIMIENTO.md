# Rendimiento y complejidad

Mediciones en Windows con Node.js v26.14.0. Las ventas se generan con el mismo generador pseudoaleatorio determinista para ambos reportes. `src/reporte_v01.js` adapta las cinco secciones del reporte inicial; `src/reporte.js` ejecuta las diez secciones de v1.0. Se mide el proceso completo, incluido inicio de Node, generación, cálculos y formato de tablas; la salida se descarta para no medir la velocidad del terminal. La tabla muestra la mediana de tres ejecuciones tras una ejecución de calentamiento.

## Comparación de versiones

| Ventas | Reporte v0.1 (ms) | Reporte v1.0 (ms) |
|---:|---:|---:|
| 10.000 | 139,3 | 160,4 |
| 100.000 | 356,6 | 521,1 |

v1.0 incorpora cinco secciones adicionales y más análisis por venta; por eso su tiempo total puede ser mayor que el reporte v0.1, que solo mostraba cinco secciones. Aun así, el proceso completo con 100.000 ventas quedó cerca de medio segundo en esta medición, muy por debajo del límite de cinco segundos. Una medición directa de `node src/reporte.js 100000` con salida descartada dio 0,451 s.

## Complejidad de las funciones

`n`: ventas; `u`: clientes distintos; `c`: ciudades distintas; `p`: productos o elementos del catálogo; `d`: días; `k`: tamaño de ventana.

| Función | Tiempo | Espacio adicional | Nota |
|---|---:|---:|---|
| `valorVenta` | O(1) | O(1) | Multiplica cantidad por precio. |
| `normalizarCiudad` | O(m) | O(m) | Normaliza un nombre de ciudad de longitud m. |
| `generarVentas` | O(n) | O(n) | Genera n registros de prueba reproducibles. |
| `totalVendido`, `totalVendidoM`, `unidadesVendidas`, `unidadesVendidasM`, `ventaMayor`, `ticketPromedio` | O(n) | O(1) | Un recorrido de las ventas. |
| `ventasDelDia` | O(n) | O(n) | Filtra una lista nueva. |
| `totalPorCiudad`, `ventasPorCiudadM` | O(n) | O(c) | Acumulan por ciudad. |
| `totalCiudadCadena` | O(n) | O(n) | Varios recorridos lineales y arreglos intermedios. |
| `totalCiudadUnaPasada` | O(n) | O(1) | Un recorrido, sin arreglos intermedios. |
| `primeraVenta` | O(1) | O(1) | Lee la primera posición. |
| `clientesRecurrentes` | O(n²) | O(u) | Versión de fuerza bruta; no se usa en el reporte final. |
| `clientesRecurrentesSet`, `comprasPorCliente`, `clientesRecurrentesMap` | O(n) promedio | O(u) | Conteo y detección con Set/Map. |
| `unidadesPorProducto` | O(n) | O(p) | Acumula unidades por producto. |
| `topProductosPorValor` | O(n + p log p) | O(p) | Agrupa y ordena los productos. |
| `comboRegaloFuerzaBruta` | O(p²) | O(1) | Prueba todos los pares; no se usa en el reporte final. |
| `comboRegalo` | O(p) promedio | O(p) | Busca complementos con Map. |
| `productoEstrellaPorCiudad` | O(n) promedio | O(n) | Conteo de productos por ciudad con Map. |
| `primerClienteUnico` | O(n) promedio | O(u) | Dos recorridos y conteo con Map. |
| `mejorSemanaBruta` | O((d-k+1)k) | O(1) | Recalcula cada bloque; solo para comparación. |
| `mejorSemana` | O(d) | O(1) | Ventana deslizante de tamaño fijo. |
| `parMasCercano` | O(p log p) | O(p) | Ordena una copia numéricamente y recorre con dos punteros. |
| `resumenVentasDelMes` (reporte) | O(n + d) | O(d) | Acumula ventas por día antes de la ventana. |

Las búsquedas de Map y Set se clasifican con su costo promedio O(1). El reporte v1.0 usa las versiones optimizadas; no llama a las funciones de fuerza bruta.

El reporte completo es O(n + p log p) esperado y O(n) en espacio por sus conteos, listas y resúmenes; en este producto, el catálogo tiene ocho elementos. Ningún recorrido del reporte contiene otro recorrido completo de las ventas.
