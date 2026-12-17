const assert = require("node:assert/strict");
const catalogo = require("./catalogo");
const ventasDia1 = require("./datos");
const {
    comboRegalo,
    comboRegaloFuerzaBruta,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require("./analitica");

function nombres(combo) {
    return combo?.map(producto => producto.nombre).sort() ?? null;
}

const casos = [
    { valor: 87000, esperado: ["Origen Huila 500 g", "Origen Sierra 500 g"] },
    { valor: 61000, esperado: ["Origen Nariño 250 g", "Taza de cerámica"] },
    { valor: 1, esperado: null }
];

for (const { valor, esperado } of casos) {
    assert.deepEqual(nombres(comboRegaloFuerzaBruta(catalogo, valor)), esperado);
    assert.deepEqual(nombres(comboRegalo(catalogo, valor)), esperado);
    console.log(`Regalo $${valor.toLocaleString("es-CO")}: OK`);
}

const estrellas = productoEstrellaPorCiudad(ventasDia1);
assert.deepEqual(
    estrellas.map(({ ciudad, producto }) => [ciudad, producto]),
    [
        ["Medellín", "Origen Huila 500 g"],
        ["Bogotá", ventasDia1[1].producto],
        ["Cali", "Prensa francesa"],
        ["Pereira", "Origen Huila 500 g"]
    ]
);
console.log("Producto estrella por ciudad: OK");

assert.equal(primerClienteUnico(ventasDia1), "C04");
assert.equal(
    primerClienteUnico([{ cliente: "A" }, { cliente: "B" }, { cliente: "B" }]),
    "A"
);
assert.equal(primerClienteUnico([{ cliente: "A" }, { cliente: "A" }]), null);
assert.equal(primerClienteUnico([]), null);
console.log("Primer cliente único: OK");
