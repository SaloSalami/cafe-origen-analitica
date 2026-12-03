function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        contador.operaciones++;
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

function ventaMayor(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
        contador.operaciones++; // Visitar una venta.

        contador.operaciones++; // Comparar si mayor es null.
        if (mayor === null) {
            mayor = venta;
        } else {
            contador.operaciones++; // Comparar valores de ventas.

            if (valorVenta(venta) > valorVenta(mayor)) {
                mayor = venta;
            }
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

function totalPorCiudad(ventas, ciudad, contador) {
    
    let total = 0;

    for (const venta of ventas) {
        contador.operaciones++; // Visitar una venta.

        contador.operaciones++; // Comparar ciudades.
        if (venta.ciudad === ciudad.toLowerCase().trim()) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function primeraVenta(ventas, contador) {
    contador.operaciones++;
    return ventas.length > 0 ? ventas[0] : null;
}


module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
};
