
const { generarVentas } = require("./generador");

const {
    totalVendido,
    ventaMayor,
    totalPorCiudad,
    primeraVenta
} = require("./analitica");

const tamaños = [100, 1000, 10000, 100000];

const resultados = [];

for (const n of tamaños) {
    // Generamos n ventas.
    const ventas = generarVentas(n);

    // Cada función comienza con su propio contador.
    const contadorTotal = { operaciones: 0 };
    const contadorMayor = { operaciones: 0 };
    const contadorCiudad = { operaciones: 0 };
    const contadorPrimera = { operaciones: 0 };

    // Ejecutamos las funciones.
    totalVendido(ventas, contadorTotal);
    ventaMayor(ventas, contadorMayor);
    totalPorCiudad(ventas, "medellin", contadorCiudad);
    primeraVenta(ventas, contadorPrimera);

    // Guardamos los resultados.
    resultados.push({
        n: n,
        totalVendido: contadorTotal.operaciones,
        ventaMayor: contadorMayor.operaciones,
        totalPorCiudad: contadorCiudad.operaciones,
        primeraVenta: contadorPrimera.operaciones
    });
}

console.table(resultados);
