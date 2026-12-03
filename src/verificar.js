
const { generarVentas } = require("./generador");

const {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    totalPorCiudad,
    ventasPorCiudadM
} = require("./analitica");

const ventas = generarVentas();

function comparar(nombre, ciclo, metodo) {
    const resultadoCiclo = ciclo;
    const resultadoMetodo = metodo;

    const iguales =
        JSON.stringify(resultadoCiclo) === JSON.stringify(resultadoMetodo);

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
