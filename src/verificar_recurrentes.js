const assert = require("node:assert/strict");
const ventasDia1 = require("./datos");
const { generarVentas } = require("./generador");
const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

function ordenar(clientes) {
    return [...clientes].sort();
}

function verificar(ventas, nombre) {
    const original = ordenar(clientesRecurrentes(ventas));
    const conSet = ordenar(clientesRecurrentesSet(ventas));
    const conMap = ordenar(clientesRecurrentesMap(ventas));

    assert.equal(new Set(conSet).size, conSet.length, `${nombre}: Set sin repetidos`);
    assert.deepEqual(conSet, original, `${nombre}: Set debe coincidir`);
    assert.deepEqual(conMap, original, `${nombre}: Map debe coincidir`);
    console.log(`${nombre}: OK (${original.length} clientes recurrentes)`);
}

verificar(ventasDia1, "Datos del Dia 1");
verificar(generarVentas(5000), "5.000 ventas generadas");
