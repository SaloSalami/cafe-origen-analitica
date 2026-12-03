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

function totalVendidoM(ventas) {
    return ventas.reduce((total, venta) => {
        return total + valorVenta(venta);
    }, 0);
}

function unidadesVendidas(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total += venta.cantidad;
    }

    return total;
}

function unidadesVendidasM(ventas) {
    return ventas.reduce((total, venta) => {
        return total + venta.cantidad;
    }, 0);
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

function totalPorCiudad(ventas) {
    const totales = {};

    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim().replace(/\s+/g, " ").toLowerCase();

        totales[ciudad] =
            (totales[ciudad] || 0) + valorVenta(venta);
    }

    return totales;
}

function ventasPorCiudadM(ventas) {
    return ventas.reduce((totales, venta) => {
        const ciudad = venta.ciudad.trim().replace(/\s+/g, " ").toLowerCase();

        totales[ciudad] =
            (totales[ciudad] || 0) + valorVenta(venta);

        return totales;
    }, {});
}

function primeraVenta(ventas, contador) {
    contador.operaciones++;
    return ventas.length > 0 ? ventas[0] : null;
}

function unidadesPorProducto(ventas) {
    return ventas.reduce((totales, venta) => {
        const producto = venta.producto;

        totales[producto] =
            (totales[producto] || 0) + venta.cantidad;

        return totales;
    }, {});
}

function topProductosPorValor(ventas, k) {
    const totales = ventas.reduce((acumulador, venta) => {
        const producto = venta.producto;

        acumulador[producto] =
            (acumulador[producto] || 0) + valorVenta(venta);

        return acumulador;
    }, {});

    return Object.entries(totales)
        .map(([producto, valor]) => ({ producto, valor }))
        .sort((a, b) => b.valor - a.valor)
        .slice(0, k);
}


module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    topProductosPorValor,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    unidadesPorProducto,
    totalPorCiudad
    
};
