const assert = require("node:assert/strict");
const catalogo = require("./catalogo");
const { parMasCercano } = require("./analitica");

function medirMediana(funcion) {
    funcion();
    const tiempos = [];

    for (let i = 0; i < 3; i++) {
        const inicio = performance.now();
        funcion();
        tiempos.push(performance.now() - inicio);
    }

    tiempos.sort((a, b) => a - b);
    return Number(tiempos[1].toFixed(2));
}

function parMasCercanoBruta(productos, presupuesto) {
    let mejor = null;
    let mejorSuma = -Infinity;

    for (let i = 0; i < productos.length; i++) {
        for (let j = i + 1; j < productos.length; j++) {
            const suma = productos[i].precio + productos[j].precio;
            if (suma <= presupuesto && suma > mejorSuma) {
                mejor = [productos[i], productos[j]];
                mejorSuma = suma;
            }
        }
    }

    return mejor;
}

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

const tiempos = [];
for (const cantidad of [1000, 10000]) {
    const productos = Array.from({ length: cantidad }, (_, i) => ({
        nombre: `Producto ${i + 1}`,
        precio: i + 1
    }));
    const presupuesto = cantidad + 1;

    let resultadoBruto;
    const fuerzaBrutaMs = medirMediana(() => {
        resultadoBruto = parMasCercanoBruta(productos, presupuesto);
    });

    let resultadoPunteros;
    const dosPunterosMs = medirMediana(() => {
        resultadoPunteros = parMasCercano(productos, presupuesto);
    });

    const sumaBruta = resultadoBruto.reduce((suma, producto) => suma + producto.precio, 0);
    const sumaPunteros = resultadoPunteros.reduce((suma, producto) => suma + producto.precio, 0);
    assert.equal(sumaPunteros, sumaBruta);
    tiempos.push({ cantidad, fuerzaBrutaMs, dosPunterosMs });
}

console.table(tiempos);
console.log("Medianas de 3 mediciones tras calentamiento; sumas máximas iguales");
