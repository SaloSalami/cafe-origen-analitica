const ventas = require("./datos");

const {
    totalVendidoM,
    unidadesVendidasM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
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
