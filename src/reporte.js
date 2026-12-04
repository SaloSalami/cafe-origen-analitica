const ventas = require("./datos");

const {
    totalVendidoM,
    unidadesVendidasM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica");

function formatearPesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

console.log("=== REPORTE DE VENTAS | CAFÉ ORIGEN ===");

console.log("\n1. RESUMEN GENERAL");
console.table([{
    registros: ventas.length,
    unidadesVendidas: unidadesVendidasM(ventas),
    totalVendido: formatearPesos(totalVendidoM(ventas))
}]);

console.log("\n2. VENTAS POR CIUDAD");
const ventasCiudad = Object.entries(totalPorCiudad(ventas)).map(([ciudad, total]) => ({
    ciudad,
    totalVendido: formatearPesos(total)
}));
console.table(ventasCiudad);

console.log("\n3. UNIDADES POR PRODUCTO");
console.table(unidadesPorProducto(ventas));

console.log("\n4. TOP 3 DE PRODUCTOS POR VALOR");
const topProductos = topProductosPorValor(ventas, 3).map(({ producto, valor }) => ({
    producto,
    valor: formatearPesos(valor)
}));
console.table(topProductos);

console.log("\n5. RESUMEN DE VENTAS POR DÍA");
const fechas = ["2026-09-01", "2026-09-07"];

for (const fecha of fechas) {
    const ventasDia = ventasDelDia(ventas, fecha);
    const totalDia = totalVendidoM(ventasDia);

    console.log(`Fecha: ${fecha}`);
    if (ventasDia.length === 0) {
        console.log("No hubo ventas este día.");
    }
    console.table([{
        cantidadDeVentas: ventasDia.length,
        unidadesVendidas: unidadesVendidasM(ventasDia),
        totalVendido: formatearPesos(totalDia)
    }]);
}
