const ventasDia1 = require("./datos");
const { generarVentas } = require("./generador");
const {
    totalVendidoM,
    unidadesVendidasM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica");

const cantidad = process.argv[2] === undefined ? null : Number(process.argv[2]);
if (cantidad !== null && (!Number.isSafeInteger(cantidad) || cantidad <= 0)) {
    console.error("Uso: node src/reporte_v01.js [cantidad-de-ventas-positiva]");
    process.exit(1);
}

const ventas = cantidad === null ? ventasDia1 : generarVentas(cantidad);

function formatearPesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

// Adaptador de medición v0.1: conserva sus cinco secciones y tablas originales.
console.log("=== REPORTE DE VENTAS | CAFÉ ORIGEN V0.1 ===");
console.log("\n1. RESUMEN GENERAL");
console.table([{
    registros: ventas.length,
    unidadesVendidas: unidadesVendidasM(ventas),
    totalVendido: formatearPesos(totalVendidoM(ventas))
}]);

console.log("\n2. VENTAS POR CIUDAD");
console.table(Object.entries(totalPorCiudad(ventas)).map(([ciudad, total]) => ({
    ciudad,
    totalVendido: formatearPesos(total)
})));

console.log("\n3. UNIDADES POR PRODUCTO");
console.table(unidadesPorProducto(ventas));

console.log("\n4. TOP 3 DE PRODUCTOS POR VALOR");
console.table(topProductosPorValor(ventas, 3).map(({ producto, valor }) => ({
    producto,
    valor: formatearPesos(valor)
})));

console.log("\n5. RESUMEN DE VENTAS POR DÍA");
for (const fecha of ["2026-09-01", "2026-09-07"]) {
    const ventasDia = ventasDelDia(ventas, fecha);
    console.log(`Fecha: ${fecha}`);
    if (ventasDia.length === 0) {
        console.log("No hubo ventas este día.");
    }
    console.table([{
        cantidadDeVentas: ventasDia.length,
        unidadesVendidas: unidadesVendidasM(ventasDia),
        totalVendido: formatearPesos(totalVendidoM(ventasDia))
    }]);
}
