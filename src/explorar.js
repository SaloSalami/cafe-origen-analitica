const ventas = require("./datos");

console.log("cantidad de registros", ventas.length);
console.log("primer registro:", ventas[0]);
console.log("ultimo registro:", ventas[ventas.length - 1]);
console.log("producto en la posicion 4:", ventas[4].producto);
console.table(ventas)