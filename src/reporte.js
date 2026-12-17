const ventasDia1 = require("./datos");
const catalogo = require("./catalogo");
const { generarVentas } = require("./generador");
const {
    valorVenta,
    totalVendidoM,
    unidadesVendidasM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesMap,
    productoEstrellaPorCiudad,
    comboRegalo,
    primerClienteUnico,
    mejorSemana
} = require("./analitica");

function formatearPesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

function leerVentas() {
    const argumento = process.argv[2];

    if (argumento === undefined) {
        return { ventas: ventasDia1, origen: "datos reales del Día 1" };
    }

    const cantidad = Number(argumento);
    if (!Number.isSafeInteger(cantidad) || cantidad <= 0) {
        console.error("Uso: node src/reporte.js [cantidad-de-ventas-positiva]");
        process.exitCode = 1;
        return null;
    }

    return {
        ventas: generarVentas(cantidad),
        origen: `${cantidad.toLocaleString("es-CO")} ventas generadas`
    };
}

function resumenVentasDelMes(ventas) {
    const totalesDiarios = Array(30).fill(0);

    for (const venta of ventas) {
        const dia = Number(venta.fecha.slice(-2));
        if (dia >= 1 && dia <= 30) {
            totalesDiarios[dia - 1] += valorVenta(venta);
        }
    }

    return totalesDiarios;
}

const seleccion = leerVentas();
if (seleccion) {
    const { ventas, origen } = seleccion;

    console.log("=== CAFÉ ORIGEN | REPORTE DE ANALÍTICA ===");
    console.log(`Datos: ${origen}`);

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

    console.log("\n5. RESUMEN DE VENTAS DIARIAS");
    for (const fecha of ["2026-09-01", "2026-09-07"]) {
        const ventasDia = ventasDelDia(ventas, fecha);
        console.log(`Fecha: ${fecha}${ventasDia.length === 0 ? " (sin ventas)" : ""}`);
        console.table([{
            registros: ventasDia.length,
            unidades: unidadesVendidasM(ventasDia),
            total: formatearPesos(totalVendidoM(ventasDia))
        }]);
    }

    console.log("\n6. CLIENTES RECURRENTES");
    const recurrentes = clientesRecurrentesMap(ventas);
    console.log(`${recurrentes.length} clientes; muestra: ${recurrentes.slice(0, 10).join(", ") || "ninguno"}`);

    console.log("\n7. PRODUCTO ESTRELLA POR CIUDAD");
    console.table(productoEstrellaPorCiudad(ventas));

    console.log("\n8. COMBO DE REGALO DE $87.000");
    const combo = comboRegalo(catalogo, 87000);
    console.table(combo
        ? combo.map(({ nombre, precio }) => ({ producto: nombre, precio: formatearPesos(precio) }))
        : []);

    console.log("\n9. CLIENTE PARA CUPÓN");
    console.log(primerClienteUnico(ventas) || "No hay clientes con una sola compra.");

    console.log("\n10. MEJOR SEMANA DE SEPTIEMBRE");
    const semana = mejorSemana(resumenVentasDelMes(ventas), 7);
    console.log(`Inicio: 2026-09-${String(semana.diaInicio).padStart(2, "0")}; total: ${formatearPesos(semana.total)}`);
}
