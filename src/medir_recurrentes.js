const { generarVentas } = require("./generador");
const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

const tamanos = [1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
    const ventas = generarVentas(n);
    const fila = { ventas: n };

    if (n <= 10000) {
        console.time(`Original ${n}`);
        const inicio = performance.now();
        clientesRecurrentes(ventas);
        fila.originalMs = Number((performance.now() - inicio).toFixed(2));
        console.timeEnd(`Original ${n}`);
    } else {
        fila.originalMs = "omitida (O(n^2))";
    }

    console.time(`Set ${n}`);
    const inicioSet = performance.now();
    clientesRecurrentesSet(ventas);
    fila.setMs = Number((performance.now() - inicioSet).toFixed(2));
    console.timeEnd(`Set ${n}`);

    console.time(`Map ${n}`);
    const inicioMap = performance.now();
    clientesRecurrentesMap(ventas);
    fila.mapMs = Number((performance.now() - inicioMap).toFixed(2));
    console.timeEnd(`Map ${n}`);

    resultados.push(fila);
}

console.table(resultados);
