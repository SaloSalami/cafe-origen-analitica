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

function ventasDelDia(ventas, fecha) {
    return ventas.filter(venta => venta.fecha === fecha);
}

function normalizarCiudad(ciudad) {
    return ciudad
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function totalPorCiudad(ventas, contador = { operaciones: 0 }) {
    const totales = {};

    for (const venta of ventas) {
        contador.operaciones++; // Visitar una venta.
        const ciudad = normalizarCiudad(venta.ciudad);

        contador.operaciones++; // Comprobar si la ciudad ya tiene un total.
        totales[ciudad] =
            (totales[ciudad] || 0) + valorVenta(venta);
    }

    return totales;
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadNormalizada = normalizarCiudad(ciudad);

    return ventas
        .map(venta => ({
            venta,
            ciudad: normalizarCiudad(venta.ciudad)
        }))
        .filter(item => item.ciudad === ciudadNormalizada)
        .map(item => valorVenta(item.venta))
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadNormalizada = normalizarCiudad(ciudad);
    let total = 0;

    for (const venta of ventas) {
        if (normalizarCiudad(venta.ciudad) === ciudadNormalizada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function ventasPorCiudadM(ventas) {
    return ventas.reduce((totales, venta) => {
        const ciudad = normalizarCiudad(venta.ciudad);

        totales[ciudad] =
            (totales[ciudad] || 0) + valorVenta(venta);

        return totales;
    }, {});
}

function primeraVenta(ventas, contador) {
    contador.operaciones++;
    return ventas.length > 0 ? ventas[0] : null;
}

function clientesRecurrentes(ventas) {
    const recurrentes = new Set();

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente) {
                recurrentes.add(ventas[i].cliente);
                break;
            }
        }
    }

    return [...recurrentes];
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

function comboRegaloFuerzaBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }

    return null;
}

function comboRegalo(catalogo, valor) {
    const preciosVistos = new Map();

    for (const producto of catalogo) {
        const complemento = valor - producto.precio;

        if (preciosVistos.has(complemento)) {
            return [preciosVistos.get(complemento), producto];
        }

        preciosVistos.set(producto.precio, producto);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const conteosPorCiudad = new Map();

    for (const venta of ventas) {
        const ciudad = normalizarCiudad(venta.ciudad);

        if (!conteosPorCiudad.has(ciudad)) {
            conteosPorCiudad.set(ciudad, {
                nombre: venta.ciudad,
                productos: new Map()
            });
        }

        const conteos = conteosPorCiudad.get(ciudad).productos;
        conteos.set(venta.producto, (conteos.get(venta.producto) || 0) + 1);
    }

    return [...conteosPorCiudad].map(([ciudad, datos]) => {
        let productoEstrella = null;
        let aparicionesMaximas = 0;

        for (const [producto, apariciones] of datos.productos) {
            if (apariciones > aparicionesMaximas) {
                productoEstrella = producto;
                aparicionesMaximas = apariciones;
            }
        }

        return {
            ciudad: datos.nombre,
            producto: productoEstrella,
            apariciones: aparicionesMaximas
        };
    });
}

function primerClienteUnico(ventas) {
    const comprasPorCliente = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;
        comprasPorCliente.set(
            cliente,
            (comprasPorCliente.get(cliente) || 0) + 1
        );
    }

    for (const venta of ventas) {
        if (comprasPorCliente.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}

function mejorSemanaBruta(dias, k) {
    if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
        return null;
    }

    let mejorTotal = -Infinity;
    let diaInicio = 1;

    for (let inicio = 0; inicio <= dias.length - k; inicio++) {
        let total = 0;

        for (let offset = 0; offset < k; offset++) {
            total += dias[inicio + offset];
        }

        if (total > mejorTotal) {
            mejorTotal = total;
            diaInicio = inicio + 1;
        }
    }

    return { total: mejorTotal, diaInicio };
}

function mejorSemana(dias, k) {
    if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
        return null;
    }

    let total = 0;
    for (let i = 0; i < k; i++) {
        total += dias[i];
    }

    let mejorTotal = total;
    let diaInicio = 1;

    for (let entra = k; entra < dias.length; entra++) {
        total += dias[entra] - dias[entra - k];

        if (total > mejorTotal) {
            mejorTotal = total;
            diaInicio = entra - k + 2;
        }
    }

    return { total: mejorTotal, diaInicio };
}

function parMasCercano(catalogo, presupuesto) {
    const productos = [...catalogo].sort((a, b) => a.precio - b.precio);
    let izquierda = 0;
    let derecha = productos.length - 1;
    let mejorPar = null;
    let mejorSuma = -Infinity;

    while (izquierda < derecha) {
        const suma = productos[izquierda].precio + productos[derecha].precio;

        if (suma <= presupuesto) {
            if (suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = [productos[izquierda], productos[derecha]];
            }
            izquierda++;
        } else {
            derecha--;
        }
    }

    return mejorPar;
}

function clientesRecurrentesSet(ventas) {
    const clientesVistos = new Set();
    const clientesRecurrentes = new Set();

    for (const venta of ventas) {
        if (clientesVistos.has(venta.cliente)) {
            clientesRecurrentes.add(venta.cliente);
        } else {
            clientesVistos.add(venta.cliente);
        }
    }

    return [...clientesRecurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;
        const cantidad = compras.has(cliente) ? compras.get(cliente) : 0;
        compras.set(cliente, cantidad + 1);
    }

    return compras;
}

function clientesRecurrentesMap(ventas) {
    return [...comprasPorCliente(ventas)]
        .filter(([, compras]) => compras > 1)
        .map(([cliente]) => cliente);
}


module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasDelDia,
    topProductosPorValor,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    unidadesPorProducto,
    totalPorCiudad,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    primeraVenta,
    comboRegaloFuerzaBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap
    
};
