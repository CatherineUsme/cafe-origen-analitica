const ventas=require("./datos");
const CATALOGO=require("./catalogo");


//Funcion valorVenta
const valorVenta = (venta) => venta.cantidad * venta.precio;

function clientesRecurrentesSet(ventas){
    const vistos = new Set();
    const recurrentes = new Set();
    for (const v of ventas){
        if (vistos.has(v.cliente)) recurrentes.add(v.cliente);
        else vistos.add(v.cliente);
    }
    return [... recurrentes]

}
//console.log(clientesRecurrentesSet(ventas))

function comprasPorCliente(ventas){
    const conteo = new Map();
    for (const v of ventas){
        const clave = v.cliente
        conteo.set(clave, (conteo.get(clave) || 0) +1 )
    }
    const recurrentes = [];
    for (const [cliente, compras] of conteo){
        if (compras > 1) recurrentes.push(cliente);
    }
    return recurrentes
}

function comboRegalo(catalogo, valor){
    for (let i=0; i<catalogo.length; i++){
        for (let j = i + 1; j < catalogo.length; j++){
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i].producto, catalogo[j].producto]
            }
        }
    };
    return null
};
//console.log(comboRegalo(CATALOGO, 87000))

function comboRegaloMap(catalogo, valor) {
    const vistos = new Map();
    for (const p of catalogo){
        const falta = valor - p.precio; 
        if( vistos.has(falta)) return [vistos.get(falta), p.producto];
        vistos.set(p.precio , p.producto);
    }
    return null
}
//console.log(comboRegaloMap(CATALOGO, 87000))

function productoEstrellaPorCiudad(ventas){
    const conteoPorCiudad = new Map();
    for (const v of ventas){
        const ciudad=v.ciudad.trim().toLowerCase();
        if(!conteoPorCiudad.has(ciudad)) conteoPorCiudad.set(ciudad, new Map())
        const productos = conteoPorCiudad.get(ciudad)
        productos.set(v.producto, (productos.get(v.producto) || 0) + 1)
    }
    const estrellas = [];
    for (const [ciudad, productos] of conteoPorCiudad) {
        let maxApariciones = 0;
        let productoEstrella = "";
        for (const [producto , cantidad ] of productos){
            if (cantidad > maxApariciones) {
                maxApariciones=cantidad
                productoEstrella=producto
            }
        }
        estrellas.push({ 
            ciudad,
            producto: productoEstrella,
            apariciones: maxApariciones 
        });
    }
    return estrellas
}
//console.log(productoEstrellaPorCiudad(ventas))

function primerClienteUnico(ventas){
    const conteo = new Map();
    for (const v of ventas){
        const clave = v.cliente
        conteo.set(clave, (conteo.get(clave) || 0) +1 )
    }
    for (const v of ventas){
        if (conteo.get(v.cliente)=== 1 ) return v.cliente
    }
    return null
}
//console.log(primerClienteUnico(ventas))

const ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
710, 380, 360, 440, 500, 590, 650, 720, 400, 370];

function mejorSemanaBruta(dias, k){
    if (dias.length < k || k<= 0) return null
    let mejorSuma = 0;
    let mejorInicio=0;
    for (let i = 0;  i<= dias.length-k; i++ ) {
        let sumaActual = 0;
        for (let j = i; j < i + k; j++) {
            sumaActual += dias[j];
        }
        if (sumaActual>mejorSuma) {
            mejorSuma = sumaActual
            mejorInicio = i;
           
        }
    }
    return {
        inicio: mejorInicio,
        total : mejorSuma
    }

}
//console.log(mejorSemanaBruta(ventasDiarias, 7));

function mejorSemana(dias,k){
    if (dias.length < k || k<= 0) return null
    let sumaActual=0;
    for (let i = 0; i < k; i++) sumaActual += dias[i];
    let mejorSuma = sumaActual;
    let mejorInicio = 0;
    for ( let i = k; i<dias.length; i++){
        sumaActual = sumaActual + dias[i] - dias[i-k]
       if (sumaActual > mejorSuma){
            mejorSuma = sumaActual
            mejorInicio = i - k + 1
        }    
    }
     return {
        inicio: mejorInicio,
        total : mejorSuma
    }
}

function parMasCercano(precios, presupuesto){
    const ordenados = [... precios].sort((a, b) => a.precio - b.precio);
    let izq = 0;
    let der = ordenados.length-1;
    let mejorSuma=-1;
    let mejorPar = null;
    while (izq < der){
        const suma = ordenados[izq].precio + ordenados[der].precio;
        if (suma <= presupuesto){
            if (suma > mejorSuma){
                mejorSuma = suma;
                mejorPar = [ordenados[izq] , ordenados[der]]
            }
            izq++
        } 
        else { der-- }
    }
    return mejorPar
}

function totalesPorDia(ventas){
    const porFecha =  new Map();
    for(const v of ventas){
        const fecha = v.fecha;
        const subtotal=valorVenta(v);
        porFecha.set(fecha, (porFecha.get(fecha) || 0) + subtotal);
    }
    const ordenadas=[... porFecha.entries()].sort((a,b) => a[0].localeCompare(b[0]))
    return {
        fechas: ordenadas.map(([fecha]) => fecha),
        totales: ordenadas.map(([, total]) => total),
    };

}

module.exports = {
    clientesRecurrentesSet,
    comprasPorCliente,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    totalesPorDia

}