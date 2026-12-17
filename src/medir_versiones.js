const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { performance } = require("node:perf_hooks");

function ejecutar(script, n) {
    const inicio = performance.now();
    const resultado = spawnSync(process.execPath, [script, String(n)], {
        stdio: "ignore"
    });

    if (resultado.status !== 0) {
        throw new Error(`Falló ${script} con ${n} ventas`);
    }

    return performance.now() - inicio;
}

function mediana(valores) {
    return [...valores].sort((a, b) => a - b)[Math.floor(valores.length / 2)];
}

const versiones = [
    { nombre: "v0.1", script: path.join(__dirname, "reporte_v01.js") },
    { nombre: "v1.0", script: path.join(__dirname, "reporte.js") }
];
const resultados = [];

for (const n of [10000, 100000]) {
    const fila = { ventas: n };

    for (const version of versiones) {
        ejecutar(version.script, n); // Calentamiento del proceso y del sistema.
        const muestras = Array.from(
            { length: 3 },
            () => ejecutar(version.script, n)
        );
        fila[`${version.nombre}Ms`] = Number(mediana(muestras).toFixed(1));
    }

    resultados.push(fila);
}

console.log("Mediana de 3 ejecuciones, proceso completo; stdio descartado");
console.table(resultados);
