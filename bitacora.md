## 12/01 15:20-
representacion de las 12 ventas

## diccionario de datos 

producto en la posicion 4: Origen Sierra 500 g
┌─────────┬────┬──────────────┬─────────┬───────────────────────┬────────────┬──────────┐
│ (index) │ id │ fecha        │ cliente │ producto              │ ciudad     │ cantidad │
├─────────┼────┼──────────────┼─────────┼───────────────────────┼────────────┼──────────┤
│ 0       │ 1  │ '2026-09-01' │ 'C01'   │ 'Origen Huila 500 g'  │ 'medellin' │ 2        │
│ 1       │ 2  │ '2026-09-01' │ 'C02'   │ 'Origen Nariño 250 g' │ 'bogota'   │ 1        │
│ 2       │ 3  │ '2026-09-02' │ 'C03'   │ 'Prensa francesa'     │ 'cali'     │ 1        │
│ 3       │ 4  │ '2026-09-02' │ 'C01'   │ 'Origen Huila 500 g'  │ 'medellin' │ 1        │
│ 4       │ 5  │ '2026-09-03' │ 'C04'   │ 'Origen Sierra 500 g' │ 'medellin' │ 3        │
│ 5       │ 6  │ '2026-09-03' │ 'C05'   │ 'Origen Nariño 250 g' │ 'bogota'   │ 2        │
│ 6       │ 7  │ '2026-09-04' │ 'C02'   │ 'Molino manual'       │ 'bogota'   │ 1        │
│ 7       │ 8  │ '2026-09-04' │ 'C06'   │ 'Origen Huila 500 g'  │ 'cali'     │ 0        │
│ 8       │ 9  │ '2026-09-05' │ 'C03'   │ 'Origen Sierra 500 g' │ 'cali'     │ 2        │
│ 9       │ 10 │ '2026-09-05' │ 'C07'   │ 'Origen Huila 500 g'  │ 'pereira'  │ 4        │
│ 10      │ 11 │ '2026-09-06' │ 'C01'   │ 'Prensa francesa'     │ 'medellin' │ 1        │
│ 11      │ 12 │ '2026-09-06' │ 'C08'   │ 'Origen Nariño 250 g' │ 'bogota'   │ 3        │
└─────────┴────┴──────────────┴─────────┴───────────────────────┴────────────┴──────────┘

id: numero asignado unico por cada venta
fecha: registro del dia mes y año 
ciudad: localidad o lugar de la venta
cliente: identificador no necesariamente unico 


## casos borde

-error 1: en la venta Id:8 se registra 0 cantidad, podria prescindirse de este dato en la tabla puesto que no suma ni quita

-error 2: hay clientes que ademas de repetirse no coinciden con su original 

