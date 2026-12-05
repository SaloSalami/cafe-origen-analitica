const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./analitica");

const tamanos = [1000, 2000, 4000, 8000, 16000, 100000];

for (const n of tamanos) {
    const ventas = generarVentas(n);
    const etiqueta = `clientesRecurrentes n=${n}`;

    console.time(etiqueta);
    clientesRecurrentes(ventas);
    console.timeEnd(etiqueta);
}
