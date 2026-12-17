const assert = require("node:assert/strict");
const { mejorSemanaBruta, mejorSemana } = require("./analitica");

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

function comparar(dias, k, nombre) {
    console.time(`${nombre} fuerza bruta`);
    const bruta = mejorSemanaBruta(dias, k);
    console.timeEnd(`${nombre} fuerza bruta`);

    console.time(`${nombre} ventana deslizante`);
    const optimizada = mejorSemana(dias, k);
    console.timeEnd(`${nombre} ventana deslizante`);

    assert.deepEqual(optimizada, bruta);
    console.log(`${nombre}: ${JSON.stringify(optimizada)}; resultados iguales`);
}

comparar(ventasDiarias, 7, "Septiembre");

const ventasAleatorias = Array.from(
    { length: 100000 },
    () => Math.floor(Math.random() * 1000) + 1
);
comparar(ventasAleatorias, 7, "100.000 días");

assert.equal(mejorSemana([], 1), null);
assert.equal(mejorSemana([10, 20], 3), null);
assert.equal(mejorSemanaBruta([10, 20], 3), null);
console.log("Casos borde: OK");
