### microreto 1
representacion de las 12 ventas

## diccionario de datos 
cantidad de registros 12
primer registro: {
  id: 1,
  fecha: '2026-09-01',
  cliente: 'C01',
  producto: 'Origen Huila 500 g',
  ciudad: 'medellin',
  cantidad: 2,
  precio: 42000
}
ultimo registro: {
  id: 12,
  fecha: '2026-09-06',
  cliente: 'C08',
  producto: 'Origen Nariño 250 g',
  ciudad: 'bogota',
  cantidad: 3,
  precio: 26000
  }

producto en la posicion 4: Origen Sierra 500 g
┌─────────┬────┬──────────────┬─────────┬───────────────────────┬────────────┬──────────┬────────┐
│ (index) │ id │ fecha        │ cliente │ producto              │ ciudad     │ cantidad │ precio │
├─────────┼────┼──────────────┼─────────┼───────────────────────┼────────────┼──────────┼────────┤
│ 0       │ 1  │ '2026-09-01' │ 'C01'   │ 'Origen Huila 500 g'  │ 'medellin' │ 2        │ 42000  │
│ 1       │ 2  │ '2026-09-01' │ 'C02'   │ 'Origen Nariño 250 g' │ 'bogota'   │ 1        │ 26000  │
│ 2       │ 3  │ '2026-09-02' │ 'C03'   │ 'Prensa francesa'     │ 'cali'     │ 1        │ 95000  │
│ 3       │ 4  │ '2026-09-02' │ 'C01'   │ 'Origen Huila 500 g'  │ 'medellin' │ 1        │ 42000  │
│ 4       │ 5  │ '2026-09-03' │ 'C04'   │ 'Origen Sierra 500 g' │ 'medellin' │ 3        │ 45000  │
│ 5       │ 6  │ '2026-09-03' │ 'C05'   │ 'Origen Nariño 250 g' │ 'bogota'   │ 2        │ 26000  │
│ 6       │ 7  │ '2026-09-04' │ 'C02'   │ 'Molino manual'       │ 'bogota'   │ 1        │ 120000 │
│ 7       │ 8  │ '2026-09-04' │ 'C06'   │ 'Origen Huila 500 g'  │ 'cali'     │ 0        │ 42000  │
│ 8       │ 9  │ '2026-09-05' │ 'C03'   │ 'Origen Sierra 500 g' │ 'cali'     │ 2        │ 45000  │
│ 9       │ 10 │ '2026-09-05' │ 'C07'   │ 'Origen Huila 500 g'  │ 'pereira'  │ 4        │ 42000  │
│ 10      │ 11 │ '2026-09-06' │ 'C01'   │ 'Prensa francesa'     │ 'medellin' │ 1        │ 95000  │
│ 11      │ 12 │ '2026-09-06' │ 'C08'   │ 'Origen Nariño 250 g' │ 'bogota'   │ 3        │ 26000  │
└─────────┴────┴──────────────┴─────────┴───────────────────────┴────────────┴──────────┴────────┘

id: numero asignado unico por cada venta
fecha: registro del dia mes y año 
ciudad: localidad o lugar de la venta
cliente: identificador no necesariamente unico 


## casos borde

-error 1: en la venta Id:8 se registra 0 cantidad, podria prescindirse de este dato en la tabla puesto que no suma ni quita

-observacion: el cliente C01 aparece varias veces. No lo tomo como error por si solo, porque un cliente puede hacer varias compras.
-error 3: Medellin aparece con mayusculas y con tilde escritas diferente; si no se normaliza puede quedar en grupos distintos.

-


### microreto 2


funcion     |   que hace    

valorVenta  - 
INICIO
    Recibir una venta
    Multiplicar cantidad por precio
    Devolver el resultado
FIN

totalVendido - 
INICIO
    Inicializar total en 0
    Recorrer todas las ventas
        Calcular el valor de cada venta
        Sumarlo al total
    Devolver total
FIN

unidades vendidas -
INICIO
    Inicializar total en 0
    Recorrer todas las ventas
        Sumar la cantidad de unidades
    Devolver total
FIN

ventaMayor - 
INICIO
    Inicializar mayor en null
    Recorrer todas las ventas
        Si no existe una venta mayor
        O la venta actual supera a la mayor
            Guardar la venta actual
    Devolver la venta mayor
FIN

ticketPromedio - 
INICIO
    Inicializar acumulador en 0
    Inicializar contador en 0
    Recorrer todas las ventas
        Si la cantidad es mayor que 0
            Sumar el valor de la venta
            Aumentar el contador
    Si el contador es 0
        Devolver 0
    Devolver acumulador dividido entre contador
FIN

ventasPorCiudad -
INICIO
    Inicializar total en 0
    Recorrer todas las ventas
        Normalizar el nombre de la ciudad
        Comparar con la ciudad buscada
        Si coinciden
            Sumar el valor de la venta
    Devolver total
FIN


### Microreto 3: reporte y revision de errores

#### Preguntas de la sesion por funcion

- `valorVenta`: recibe una venta y transforma cantidad por precio; no recorre ni acumula una lista.
- `totalVendido`: recorro las ventas y acumulo el dinero de cada una.
- `totalVendidoM`: recorro todas las ventas, no filtro, transformo cada venta en cantidad por precio y acumulo el dinero.
- `unidadesVendidas`: recorro las ventas y acumulo las unidades.
- `unidadesVendidasM`: recorro todas las ventas, no filtro ni agrupo y acumulo las cantidades.
- `ventaMayor`: recorro las ventas y comparo su valor para guardar la de mayor valor.
- `ticketPromedio`: recorro las ventas, filtro las que tienen cantidad mayor a cero, acumulo su valor y cuento las ventas para sacar el promedio.
- `ventasDelDia`: recorro las ventas y filtro las que tienen la fecha indicada.
- `totalPorCiudad`: recorro las ventas, normalizo la ciudad y acumulo el valor de cada venta por ciudad.
- `ventasPorCiudadM`: recorro las ventas, normalizo la ciudad y acumulo el valor por grupo usando `reduce`.
- `primeraVenta`: revisa si hay ventas y devuelve la primera; no necesita acumular.
- `unidadesPorProducto`: recorro las ventas, agrupo por producto y acumulo las unidades.
- `topProductosPorValor`: recorro las ventas, agrupo y acumulo el valor por producto; despues ordeno una lista nueva y tomo los primeros k.

#### Error 1: ciudades duplicadas por su escritura

- Sintoma: una ciudad aparecia en mas de un grupo, por ejemplo `Bogota` y `bogota `.
- Entrada que lo produce: dos ventas con esas dos escrituras de ciudad.
- Hipotesis: el nombre se estaba usando como llave sin limpiar mayusculas, espacios y tildes.
- Prueba realizada: `node src/verificar.js` agrupa una venta de 26000 en `Bogota` y dos de 26000 en `bogota `; verifica que quede una sola ciudad con 78000.
- Causa: las cadenas diferentes se guardaban como grupos diferentes.
- Correccion: `normalizarCiudad` quita espacios de sobra, pasa a minusculas y quita tildes antes de agrupar.

#### Error 2: reporte de un dia sin ventas

- Sintoma: un dia vacio podia dar un promedio `NaN` o fallar si se intentaba leer la primera venta.
- Entrada que lo produce: buscar `2026-09-07`, fecha que no aparece en los datos.
- Hipotesis: el calculo no contemplaba que la lista filtrada pudiera quedar vacia.
- Prueba realizada: `node src/verificar.js` revisa que el dia no tenga ventas, que el total y las unidades sean 0 y que `ticketPromedio` devuelva 0. `node src/reporte.js` muestra el mensaje para ese dia.
- Causa: al dividir entre cero ventas o asumir que siempre hay un registro, el resultado no es valido.
- Correccion: `ticketPromedio` devuelve 0 cuando no hay ventas; el reporte comprueba si la lista esta vacia antes de mostrar el mensaje.


### Microreto 9: clientes recurrentes con Set

#### Metodo de resolucion

1. **Entender:** la entrada es un arreglo de ventas; cada venta debe tener un identificador `cliente`. La salida es un arreglo con cada cliente que aparece en dos o mas ventas, sin duplicados. Una lista vacia produce una lista vacia. Una venta de un cliente no lo hace recurrente. Se asume que el identificador de cliente existe y se compara tal como viene en los datos.
2. **Ejemplos y casos borde:** con clientes `A, B, A`, el resultado es `A`; con `A, A, A`, el resultado sigue siendo `A` una sola vez; con `A, B` o con una lista vacia, no hay recurrentes. Las ventas que comparten cliente cuentan aunque tengan cantidad cero, porque se cuentan compras/ registros de venta, no unidades.
3. **Fuerza bruta:** para cada venta, recorrer todas las demas ventas y contar cuantas tienen el mismo cliente; incluirlo si aparece al menos dos veces y evitar agregarlo repetidamente. Esto cuesta O(n^2) tiempo y hasta O(u) memoria para el resultado, donde n es el numero de ventas y u la cantidad de clientes distintos.
4. **Idea de optimizacion:** registrar en un Set los clientes vistos. Si un cliente vuelve a aparecer, agregarlo al Set de recurrentes. Las busquedas e inserciones de Set tienen costo promedio O(1), asi que se hace una pasada: O(n) tiempo y O(u) memoria auxiliar en el peor caso.
5. **Implementar:** `clientesRecurrentesSet(ventas)` usa `clientesVistos.has` y `.add`, junto con `clientesRecurrentes.add`; retorna los recurrentes como arreglo.
6. **Probar:** se compararon los resultados ordenados con los datos del Dia 1 y 5.000 ventas generadas; tambien se midieron los tres metodos.

#### Implementacion Set

La funcion hace una sola pasada. `clientesVistos` detecta la segunda aparicion y `clientesRecurrentes` garantiza que cada identificador salga una sola vez. La complejidad es O(n) tiempo promedio y O(u) memoria.

#### Comparacion y medicion

Se compararon los resultados ordenados con las ventas del Dia 1 y 5.000 ventas generadas; las tres versiones coincidieron. Tiempos en ms (una ejecucion local):

| Ventas | Original | Set | Map |
| ---: | ---: | ---: | ---: |
| 1.000 | 3.00 | 0.61 | 2.61 |
| 10.000 | 178.90 | 4.09 | 4.78 |
| 100.000 | omitida | 60.64 | 28.30 |

La original se omitio en 100.000 por su costo cuadratico. Set y Map crecieron de forma aproximadamente lineal y quedaron bajo un segundo en esta medicion. La optimizacion usa O(u) memoria auxiliar para guardar clientes vistos o conteos, ademas del arreglo resultado.




### Microreto 4: predicción y medición de operaciones

#### Predicción (antes de medir)

Si `n` se multiplica por 10, predigo que `totalVendido` hará 10 veces más operaciones, porque recorre cada venta una vez. `ventaMayor` también hará aproximadamente 10 veces más: recorre la lista y compara cada venta con la mayor actual. `totalPorCiudad` hará 10 veces más, pues visita cada venta y comprueba si ya existe el grupo de ciudad. `primeraVenta` conservará el mismo número de operaciones, porque solo consulta la primera posición. Ninguna de estas funciones debería crecer como n².

#### Resultados

Se ejecutó `node src/medir.js` con ventas generadas para cada tamaño. El contador registra una operación por visita al elemento y una por comparación/comprobación instrumentada. En `ventaMayor`, se cuenta la visita, la comprobación `mayor === null` y, salvo para la primera venta, la comparación de valores. En `totalPorCiudad`, se cuenta la visita y la comprobación de si ya hay un total para esa ciudad.

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 299 | 200 | 1 |
| 1.000 | 1.000 | 2.999 | 2.000 | 1 |
| 10.000 | 10.000 | 29.999 | 20.000 | 1 |
| 100.000 | 100.000 | 299.999 | 200.000 | 1 |

#### Comparación y clasificación

Al multiplicar `n` por 10, `totalVendido` y `totalPorCiudad` multiplican sus conteos por 10. `ventaMayor` también lo hace aproximadamente por 10 (por ejemplo, de 299 a 2.999); su conteo exacto es `3n - 1`, por las comparaciones adicionales de la búsqueda del máximo. `primeraVenta` permanece en 1 operación. Los resultados coinciden con la predicción.

- `totalVendido`: **O(n)**. El `for...of` visita cada venta una vez.
- `ventaMayor`: **O(n)**. Tiene un solo recorrido; las comparaciones dentro de cada vuelta son constantes.
- `totalPorCiudad`: **O(n)**. Tiene un solo recorrido y una comprobación de agrupación por venta; la cantidad fija de ciudades no agrega otro recorrido anidado.
- `primeraVenta`: **O(1)**. Consulta la longitud y, si existe, la posición cero sin recorrer la lista.

No hay una función **O(n²)** entre las medidas: ninguna ejecuta un recorrido completo de las ventas dentro de otro recorrido completo.

### Clientes recurrentes: traza

Ventas: C01, C02, C01, C03, C02.

| Pares comparados | Resultado |
|---|---|
| C01-C02, C01-C01, C01-C03, C01-C02 | 4 |
| C02-C01, C02-C03, C02-C02 | 3 |
| C01-C03, C01-C02 | 2 |
| C03-C02 | 1 |

En total hace 10 comparaciones entre clientes. Con n ventas, compara cada par una vez: n(n-1)/2.

### Clientes recurrentes: tiempos

Use el generador de ventas. Estos fueron los tiempos medidos:

| Ventas | Tiempo |
|---:|---:|
| 1.000 | 8,75 ms |
| 2.000 | 21,247 ms |
| 4.000 | 83,481 ms |
| 8.000 | 402,433 ms |
| 16.000 | 1,545 s |
| 100.000 | 1 min 18,481 s |

Desde 2.000 ventas, al duplicar los datos el tiempo crece cerca de cuatro veces. Esto coincide con el crecimiento cuadratico de los dos ciclos. Los primeros tiempos tambien dependen del calentamiento de Node.

Con el tiempo de 16.000, estime unos 60 segundos para 100.000; por eso hice esa prueba. El tiempo real fue 1 min 18 s. Para 1.000.000, tomando ese tiempo y multiplicando por 100, estimo 2 h 10 min 48 s.

`includes` tambien busca dentro de `recurrentes`. En el peor caso puede revisar muchos clientes cada vez que encuentra un par igual. Esto puede llevar el costo hasta O(n^3), aunque con los datos generados los tiempos observados se acercan a O(n^2).

Conclusion para la gerente: el reporte compara las compras entre si para encontrar clientes repetidos. Con mas ventas, el trabajo crece muy rapido; 100.000 ya tarda mas de un minuto y un millon podria tardar mas de dos horas.

### Totales por ciudad: recorridos

Con 10.000 ventas, `totalCiudadCadena` y `totalCiudadUnaPasada` dieron el mismo total para Medellin. La comprobacion esta en `node src/verificar.js`.

- La cadena hace 4 recorridos: `map`, `filter`, `map` y `reduce`.
- La cadena crea 3 arreglos nuevos: uno en cada `map` y otro en `filter`.
- Una pasada hace 1 recorrido con `for...of` y no crea arreglos nuevos.
- Ambas tardan O(n). La cadena es O(4n), que se simplifica a O(n) porque se quita la constante 4.
- La cadena usa O(n) memoria adicional por los arreglos. Una pasada usa O(1) memoria adicional.

### Memoria de las funciones

Se cuenta memoria adicional respecto al numero de ventas. Los grupos distintos pueden crecer hasta n.

| Funcion | Espacio | Motivo |
|---|---|---|
| `valorVenta` | O(1) | Usa un resultado numerico. |
| `totalVendido`, `totalVendidoM` | O(1) | Solo guardan el acumulado. |
| `unidadesVendidas`, `unidadesVendidasM` | O(1) | Solo guardan el acumulado. |
| `ventaMayor` | O(1) | Guarda una referencia a la venta mayor. |
| `ticketPromedio` | O(1) | Usa acumulado y contador. |
| `ventasDelDia` | O(n) | `filter` devuelve un arreglo nuevo. |
| `normalizarCiudad` | O(1) | Trabaja con una ciudad a la vez. |
| `totalPorCiudad`, `ventasPorCiudadM` | O(n) | Guardan un total por ciudad distinta. |
| `totalCiudadCadena` | O(n) | Crea arreglos intermedios proporcionales a las ventas. |
| `totalCiudadUnaPasada` | O(1) | Solo guarda el total actual. |
| `primeraVenta` | O(1) | Devuelve una referencia sin copiar la lista. |
| `clientesRecurrentes` | O(n) | El arreglo de resultado puede crecer con los clientes. |
| `unidadesPorProducto` | O(n) | Guarda un total por producto distinto. |
| `topProductosPorValor` | O(n) | Crea mapas y arreglos por producto distinto. |

Dejo `totalCiudadUnaPasada` en el motor para el reporte. Es facil de leer y usa memoria constante; la cadena tambien es O(n) en tiempo, pero crea tres arreglos. En un servidor con memoria limitada, prefiero evitar esos arreglos.

### Parte 10: combos de regalo

`comboRegaloFuerzaBruta` prueba cada par distinto: O(n^2) tiempo y O(1) espacio adicional. `comboRegalo` guarda precios vistos en un Map y busca el complemento en una pasada: O(n) tiempo promedio y O(n) espacio.

Para $87.000, la pasada guarda Origen Nariño ($26.000) y luego Origen Huila ($42.000). Al llegar a Origen Sierra ($45.000), busca $42.000; lo encuentra en el Map y devuelve Huila y Sierra. Los dos métodos también se comprobaron con $61.000 y con $1, que no tiene combinación.

`productoEstrellaPorCiudad` cuenta en un Map por ciudad y producto: O(n) tiempo promedio y O(n) espacio. Si hay empate, conserva el producto que apareció primero en las ventas.

`primerClienteUnico` cuenta clientes en un primer recorrido y busca en el orden original en un segundo: O(n) tiempo y O(u) espacio. En el Día 1 devuelve C04.

### Parte 11: mejor semana

La fuerza bruta vuelve a sumar cada bloque: O((n-k+1)k), espacio O(1). La ventana deslizante suma la primera semana y después resta el día que sale y suma el que entra: O(n) tiempo y O(1) espacio.

| Inicio (día de septiembre) | Total (miles) |
| ---: | ---: |
| 1 | 3.230 |
| 2 | 3.210 |
| 3 | 3.090 |

La mejor semana inicia el día 24 y suma 3.670 miles. En una ejecución, fuerza bruta y ventana dieron el mismo resultado en septiembre y en 100.000 días; tardaron 3,899 ms y 1,297 ms, respectivamente, para los datos generados. `k` fue 7.

`parMasCercano` ordena una copia del catálogo numéricamente y recorre con dos punteros: O(n log n) por ordenar, luego O(n) por recorrer; O(n) espacio por la copia. Para $100.000, los precios ordenados (miles) son 18, 26, 35, 42, 45, 79, 95 y 120. Traza: 18+120=138, excede, baja el puntero derecho; 18+95=113, excede, vuelve a bajar; 18+79=97, cabe y queda como mejor par, así que sube el izquierdo; 26+79=105, excede y baja el derecho; 26+45=71, cabe pero no mejora 97. Los punteros continúan hasta cruzarse. Devuelve filtros y Huila 1 kg por $97.000.

Comparé contra fuerza bruta en catálogos sintéticos con precios 1..n y presupuesto n+1; ambos métodos dieron la misma suma máxima. Mediana de tres ejecuciones tras calentamiento:

| Productos | Fuerza bruta (ms) | Ordenar y dos punteros (ms) |
| ---: | ---: | ---: |
| 1.000 | 1,78 | 0,12 |
| 10.000 | 174,51 | 0,53 |

### Cierre de semana: 12 MiniRetos

| MiniReto | Trabajo y estrategia aplicada |
|---:|---|
| 1 | Exploré las 12 ventas, describí sus campos y anoté problemas de calidad de datos. |
| 2 | Diseñé en pasos el cálculo de ventas, unidades, promedios y agrupaciones antes de programar. |
| 3 | Integré el primer reporte y corregí la normalización de ciudades y el caso de días vacíos. |
| 4 | Predije y conté operaciones; comparé el crecimiento observado con O(n) y O(1). |
| 5 | Organicé las funciones de analítica para resumir valores, unidades, productos y ciudades. |
| 6 | Generé datos sintéticos de distintos tamaños y medí las funciones con el mismo método. |
| 7 | Comparé varias formas de agrupar ventas por ciudad y elegí el recorrido de una pasada. |
| 8 | Analicé clientes recurrentes con pares y registré el costo de la búsqueda por fuerza bruta. |
| 9 | Reemplacé la comparación repetida por Set y Map; verifiqué que las versiones coincidieran. |
| 10 | Resolví complementos y frecuencias con Map; encontré clientes únicos con dos recorridos. |
| 11 | Usé ventana deslizante para semanas y dos punteros para pares bajo presupuesto. |
| 12 | Integré un reporte ejecutable, medí v0.1 frente a v1.0 y preparé la documentación de entrega. |

La estrategia común fue entender entradas, salidas y bordes; establecer un resultado de referencia; optimizar con la estructura apropiada; comparar resultados; y medir antes de cerrar la bitácora.
