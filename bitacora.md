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

-error 2: clientes 1 se repiten no coinciden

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



