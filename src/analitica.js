function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total += valorVenta(venta);
    }

    return total;
}

function unidadesVendidas(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total += venta.cantidad;
    }

    return total;
}

function ventaMayor(ventas) {
    let mayor = null;

    for (const venta of ventas) {
        if (
            mayor === null ||
            valorVenta(venta) > valorVenta(mayor)
        ) {
            mayor = venta;
        }
    }

    return mayor;
}

    function ticketPromedio(ventas) {
    let acumulador = 0;
    let contador = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            acumulador += valorVenta(venta);
            contador++;
        }
    }

    if (contador === 0) {
        return 0;
    }

    return acumulador / contador;
}

function ventasPorCiudad(ventas, ciudad) {
    let total = 0;

    for (const venta of ventas) {
        const ciudadVenta = venta.ciudad.trim().toLowerCase();
        const ciudadBuscada = ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }

    return total;
}


module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
};
