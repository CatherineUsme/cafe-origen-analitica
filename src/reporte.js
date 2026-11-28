const ventasReales = require("./datos");
const analitica = require("./analitica");
const CATALOGO = require("./catalogo");
const optimizadas = require("./optimizadas");
const {generarVentas} = require("./generador");

//decision trabaja con datos o con el generador
const cantidad = Number(process.argv[2]);
const ventas = cantidad > 0 ? generarVentas(cantidad) : ventasReales;

//Cronometro
console.time("Reporte v1.0");

// formato pesos
const formato = (numero) => `$${Math.round(numero).toLocaleString("es-CO")}`

//calcular los datos funciones base analitica
const totalVendido = analitica.totalVendidoM(ventas);
const unidadesTotales=analitica.unidadesVendidasM(ventas);
const ventaMayor=analitica.ventaMayor(ventas);
const ticketPromedio=analitica.ticketPromedio(ventas);
const totalPorCiudad=analitica.totalPorCiudad(ventas);
const unidadesPorProducto=analitica.unidadesPorProducto(ventas);
const topProductosPorValor=analitica.topProductosPorValor(ventas, 3)

// calculo optimizadas
const recurrentes = optimizadas.clientesRecurrentesSet(ventas);
const estrellasPorCiudad = optimizadas.productoEstrellaPorCiudad(ventas);
const comboTarjeta = optimizadas.comboRegaloMap(CATALOGO, 87000);
const comboPresupuesto = optimizadas.parMasCercano(CATALOGO, 100000);
const clienteCupon = optimizadas.primerClienteUnico(ventas);
const resumenDias = optimizadas.totalesPorDia(ventas);
const semanaGanadora = optimizadas.mejorSemana(resumenDias.totales, 7);


// impresion repote

console.log(`=======================================================
=                REPORTE VENTAS CAFE                  =
======================================================= `)

console.group(`1. Resumen General
-------------------------------------------------------`);
console.log(`${"Total vendido:".padEnd(35)} ${formato(totalVendido).padStart(15)}`)
console.log(`${"Unidades vendido:".padEnd(35)} ${String(unidadesTotales).padStart(15)}`)
console.log(`${"Mayor venta:".padEnd(24)} ${ventaMayor.producto} (${String(ventaMayor.cantidad)} uds)`)
console.log(`${"ticket promedio:".padEnd(35)} ${formato(ticketPromedio).padStart(15)}`)
console.groupEnd();
console.log("");

console.group(`2. Ventas por ciudad
-------------------------------------------------------`);
for (const [ciudad , total] of Object.entries(totalPorCiudad)){
    const ciudadCapitalizada= ciudad.charAt(0).toUpperCase() + ciudad.slice(1)
    console.log(`${ciudadCapitalizada.padEnd(35)} ${formato(total).padStart(15)}`)
}
console.groupEnd();
console.log("");

console.group(`3. Ventas por producto
-------------------------------------------------------`);
for (const [producto , total] of Object.entries(unidadesPorProducto)){
    console.log(`${producto.padEnd(35)} ${(String(total) + " und").padStart(15)}`)
}
console.groupEnd();
console.log("");

console.group(`4. Top 3 Productos por valor
-------------------------------------------------------`);
for (const [producto , total] of topProductosPorValor){
    console.log(`${producto.padEnd(35)} ${formato(total).padStart(15)}`)
}
console.groupEnd();
console.log("");

console.group(`5. Clientes recurrentes
-------------------------------------------------------`);
console.log(`${"Total clientes recurrentes:".padEnd(35)} ${String(recurrentes.length).padStart(15)}`);
console.log(`Listado: ${recurrentes.length > 0 ? recurrentes.join(", ") : "Ninguno"}`);
console.groupEnd();
console.log("");

console.group(`6. Producto estrella por ciudad
-------------------------------------------------------`);
for (const item of estrellasPorCiudad) {
    const ciudadCap = item.ciudad.charAt(0).toUpperCase() + item.ciudad.slice(1);
    console.log(`${ciudadCap.padEnd(20)} ${item.producto.padEnd(22)} (${item.apariciones} ventas)`);
}
console.groupEnd();
console.log("");

console.group(`7. Combos de regalo sugeridos
-------------------------------------------------------`);
console.log(`Tarjeta exacta ($87.000):   ${comboTarjeta ? comboTarjeta.join(" + ") : "Sin combinación"}`);
if (comboPresupuesto) {
    const sumaCombo = comboPresupuesto[0].precio + comboPresupuesto[1].precio;
    console.log(`Presupuesto ($100.000):     ${comboPresupuesto[0].producto} + ${comboPresupuesto[1].producto} (${formato(sumaCombo)})`);
} else {
    console.log(`Presupuesto ($100.000):     Sin combinación`);
}
console.groupEnd();
console.log("");

console.group(`8. Cliente para cupón (primera compra única)
-------------------------------------------------------`);
console.log(`${"Cliente seleccionado:".padEnd(35)} ${(clienteCupon ?? "Ninguno").padStart(15)}`);
console.groupEnd();
console.log("");

console.group(`9. Mejor semana de ventas (ventana de 7 días)
-------------------------------------------------------`);
if (semanaGanadora) {
    const desde = resumenDias.fechas[semanaGanadora.inicio];
    const hasta = resumenDias.fechas[semanaGanadora.inicio + 6];
    console.log(`${"Rango de fechas:".padEnd(35)} ${(desde + " a " + hasta).padStart(24)}`);
    console.log(`${"Total vendido en la semana:".padEnd(35)} ${formato(semanaGanadora.total).padStart(15)}`);
} else {
    console.log("Se requieren al menos 7 días distintos de ventas.");
}
console.groupEnd();
console.log("=======================================================");

console.timeEnd("Reporte v1.0");