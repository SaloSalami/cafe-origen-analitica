const ventas = require("./datos");

const {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    totalPorCiudad,
    ventasPorCiudadM,
    ventasDelDia,
    ticketPromedio,
    clientesRecurrentes
} = require("./analitica");

function comparar(nombre, ciclo, metodo) {
    const iguales = JSON.stringify(ciclo) === JSON.stringify(metodo);
    console.log(`${nombre}: ${iguales ? "OK" : "DIFERENTE"}`);
}

comparar(
    "Total vendido",
    totalVendido(ventas, { operaciones: 0 }),
    totalVendidoM(ventas)
);

comparar(
    "Unidades vendidas",
    unidadesVendidas(ventas),
    unidadesVendidasM(ventas)
);

comparar(
    "Ventas por ciudad",
    totalPorCiudad(ventas),
    ventasPorCiudadM(ventas)
);

const ciudadesPrueba = [
    { ciudad: "Bogot\u00e1", cantidad: 1, precio: 26000 },
    { ciudad: "bogota ", cantidad: 2, precio: 26000 }
];
const totalesCiudadPrueba = totalPorCiudad(ciudadesPrueba);
const ciudadUnica = Object.keys(totalesCiudadPrueba).length === 1
    && totalesCiudadPrueba.bogota === 78000;
console.log(`Ciudades con distinta escritura: ${ciudadUnica ? "OK" : "DIFERENTE"}`);

const diaSinVentas = ventasDelDia(ventas, "2026-09-07");
const diaSinVentasCorrecto = diaSinVentas.length === 0
    && totalVendidoM(diaSinVentas) === 0
    && unidadesVendidasM(diaSinVentas) === 0
    && ticketPromedio(diaSinVentas) === 0;
console.log(`Dia sin ventas: ${diaSinVentasCorrecto ? "OK" : "DIFERENTE"}`);

const recurrentesCorrectos = JSON.stringify(clientesRecurrentes(ventas))
    === JSON.stringify(["C01", "C02", "C03"]);
console.log(`Clientes recurrentes: ${recurrentesCorrectos ? "OK" : "DIFERENTE"}`);
