// La semilla fija hace reproducibles los reportes y las mediciones.
function generarVentas(n) {
    let estadoAleatorio = 20260901;
    const aleatorio = () => {
        estadoAleatorio = (1664525 * estadoAleatorio + 1013904223) >>> 0;
        return estadoAleatorio / 4294967296;
    };

    const productos = [
        { nombre: "Origen Huila 500 g", precio: 42000 },
        { nombre: "Origen Nariño 250 g", precio: 26000 },
        { nombre: "Prensa francesa", precio: 95000 },
        { nombre: "Origen Sierra 500 g", precio: 45000 },
        { nombre: "Molino manual", precio: 120000 }
    ];

    const ciudades = ["medellin", "bogota", "cali", "pereira"];

    // Cantidad de clientes distintos: entre 1 y n/3.
    const cantidadClientes = Math.max(1, Math.floor(n / 3));

    const ventas = [];

    for (let i = 0; i < n; i++) {
        const producto = productos[
            Math.floor(aleatorio() * productos.length)
        ];

        const ciudad = ciudades[
            Math.floor(aleatorio() * ciudades.length)
        ];

        const clienteNumero =
            Math.floor(aleatorio() * cantidadClientes) + 1;

        const cantidad = Math.floor(aleatorio() * 5) + 1;
        const dia = Math.floor(aleatorio() * 30) + 1;

        ventas.push({
            id: i + 1,
            fecha: `2026-09-${String(dia).padStart(2, "0")}`,
            cliente: `C${String(clienteNumero).padStart(2, "0")}`,
            producto: producto.nombre,
            ciudad: ciudad,
            cantidad: cantidad,
            precio: producto.precio
        });
    }

    return ventas;
}

module.exports = { generarVentas };
