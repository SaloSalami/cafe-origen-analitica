const assert = require("node:assert/strict");
const catalogo = require("./catalogo");
const { parMasCercano } = require("./analitica");

const par100000 = parMasCercano(catalogo, 100000);
assert.deepEqual(
    par100000.map(producto => producto.precio).sort((a, b) => a - b),
    [18000, 79000]
);
assert.ok(par100000.reduce((total, producto) => total + producto.precio, 0) <= 100000);

const par140000 = parMasCercano(catalogo, 140000);
assert.deepEqual(
    par140000.map(producto => producto.precio).sort((a, b) => a - b),
    [45000, 95000]
);
assert.equal(parMasCercano(catalogo, 40000), null);

console.log("Presupuestos 100.000, 140.000 y 40.000: OK");
