# Semana 1: Café Origen

## Reto 1: Primer tueste

### Punto 5: Diccionario de Datos (`ventas`)

| Propiedad | Tipo     | Significado                                                                 |
| :-------- | :------- | :-------------------------------------------------------------------------- |
| `id`      | `number` | Identificador único numérico de cada registro de venta.                     |
| `fecha`   | `string` | Fecha en que se realizó la venta (en formato ISO `AAAA-MM-DD`).             |
| `cliente` | `string` | Código identificador único del cliente que realizó la compra (ej. `"C01"`). |
| `producto`| `string` | Nombre y presentación (gramaje) del café vendido.                           |
| `ciudad`  | `string` | Ciudad donde se registró o entregó la venta.                                |
| `cantidad`| `number` | Número de unidades o bolsas vendidas en la transacción.                     |
| `precio`  | `number` | Precio unitario de cada producto en pesos colombianos (COP).                |


### Punto 6: Casos borde detectados

| Problemas en los datos                        | Decisión                       |
| :---------------------------------------------| :----------------------------- |
| Ciudades: hay un Medellín con m minúscula     | Estandarizar antes de procesar |
| Cantidades: la venta 8 tiene cantidad en cero | No cuenta en el ticket         |
| Clientes: hay clientes con varias ventas      | Es válido                      |


---
## Reto 2: los numeros del dia

### Punto 1: Plan indicador - pseudocodigo

#### 1. total Vendido:
    -Que recorre:el arreglo de ventas
    -Que condicion aplico: ninguna, todas se suman
    -Que acumulo: la nueva constante valorVenta( cantidad * precio) 
    -Con que valor inicio: totalVentas=0


#### 2.  cuántas unidades salieron:
    -Que recorre: el arreglo de ventas
    -Que condicion aplico: ninguna, todas se suman
    -Que acumulo: la propiedad cantidad
    -Con que valor inicio: unidades=0

#### 3. cuál fue la venta más grande:
    -Que recorre: el arreglo de ventas
    -Que condicion aplico: tengo un pibote (mayor) y voy comparando cada valor venta con ese valor y si es mayor reemplazo ese pibote
    -Que acumulo: no se acumula solo se compara
    -Con que valor inicio: como se devuelve todo el objeto arranco pretendiento que la posicion cero es el mayor. mayor=ventas[0]

#### 4. cuánto gasta en promedio un cliente por compra (el ticket promedio):
    -Que recorre: el arreglo de ventas
    -Que condicion aplico: venta valida, cantidad >0
    -Que acumulo:se reuntiliza totalVenta y se divide por el total de ventas validas
    -Con que valor inicio: desde la posicion 0

### Punto 6: Prueba entradas 

  **Caso Arreglo vacio**:
  **totalVendido** = debe devolver cero, al no haber ventas que sumar
  **unidadesVendidas** = debe devolver cero, al no haber ventas que sumar
  **ventaMayor** = debe devolver null, porque no hay ningun objeto dentro del arreglo
  **ticketPromedio** = debe devolver cero, al no haber ventas que promediar
  **ventasPorCiudad** = debe devolver cero, al no haber ventas que sumar

### Punto 7 - Tablas de trazas

#### Tabla de Trazas: `ticketPromedio(ventas)`

    | Iteración (`id`) | `cantidad` | `precio` | ¿`v.cantidad > 0`? | `valorVenta(v)` | `total`  | `validas` |
    | :--------------- | :--------- | :------- | :----------------- | :-------------- | :------- | :---------|
    | **Inicio**       | —          | —        | —                  | —               | `0`      | `0`       |
    | `1`              | `2`        | `42000`  | ✅ Sí (`true`)     | `84000`         | `84000`  | `1`       |
    | `2`              | `1`        | `26000`  | ✅ Sí (`true`)     | `26000`         | `110000` | `2`       |
    | `3`              | `1`        | `95000`  | ✅ Sí (`true`)     | `95000`         | `205000` | `3`       |
    | `4`              | `1`        | `42000`  | ✅ Sí (`true`)     | `42000`         | `247000` | `4`       |
    | `5`              | `3`        | `45000`  | ✅ Sí (`true`)     | `135000`        | `382000` | `5`       |
    | `6`              | `2`        | `26000`  | ✅ Sí (`true`)     | `52000`         | `434000` | `6`       |
    | `7`              | `1`        | `120000` | ✅ Sí (`true`)     | `120000`        | `554000` | `7`       |
    | `8`              | `0`        | `42000`  | ❌ No (`false`)    | *(Se omite)*    | `554000` | `7`       |
    | `9`              | `2`        | `45000`  | ✅ Sí (`true`)     | `90000`         | `644000` | `8`       |
    | `10`             | `4`        | `42000`  | ✅ Sí (`true`)     | `168000`        | `812000` | `9`       |
    | `11`             | `1`        | `95000`  | ✅ Sí (`true`)     | `95000`         | `907000` | `10`      |
    | `12`             | `3`        | `26000`  | ✅ Sí (`true`)     | `78000`         | `985000` | `11`      |


#### Tabla de Trazas: `ventasPorCiudad(ventas, "Medellín")`

    * **Valor buscado normalizado (`buscada`):** `"medellín"`

    | Iteración (`id`) | `v.ciudad` (original) | Normalizado  | ¿Coincide con `buscada`? | `valorVenta(v)` | `total` (acumulado) |
    | :--------------- | :-------------------- | :------------| :----------------------- | :-------------- | :------------------ |
    | **Inicio**       | —                     | —            | —                        | —               | `0`                 |
    | `1`              | `"Medellín"`          | `"medellín"` | ✅ Sí (`true`)           | `84000`         | `84000`             |
    | `2`              | `"Bogotá"`            | `"bogotá"`   | ❌ No (`false`)          | *(Se omite)*    | `84000`             |
    | `3`              | `"Cali"`              | `"cali"`     | ❌ No (`false`)          | *(Se omite)*    | `84000`             |
    | `4`              | `"Medellín"`          | `"medellín"` | ✅ Sí (`true`)           | `42000`         | `126000`            |
    | `5`              | `"medellín"`          | `"medellín"` | ✅ Sí (`true`)           | `135000`        | `261000`            |
    | `6`              | `"Bogotá"`            | `"bogotá"`   | ❌ No (`false`)          | *(Se omite)*    | `261000`            |
    | `7`              | `"Bogotá"`            | `"bogotá"`   | ❌ No (`false`)          | *(Se omite)*    | `261000`            |
    | `8`              | `"Cali"`              | `"cali"`     | ❌ No (`false`)          | *(Se omite)*    | `261000`            |
    | `9`              | `"Cali"`              | `"cali"`     | ❌ No (`false`)          | *(Se omite)*    | `261000`            |
    | `10`             | `"Pereira"`           | `"pereira"`  | ❌ No (`false`)          | *(Se omite)*    | `261000`            |
    | `11`             | `"Medellín"`          | `"medellín"` | ✅ Sí (`true`)           | `95000`         | `356000`            |
    | `12`             | `"Bogotá "`           | `"bogotá"`   | ❌ No (`false`)          | *(Se omite)*    | `356000`            |

---

## Reto 3:  Del ciclo al metodo

### Punto 6. Análisis Funcional por Método

#### 1. `totalVendidoM(ventas)`
  * **¿Qué recorro?** El arreglo completo `ventas` usando `.reduce()`.
  * **¿Qué filtro?** Ningún elemento; se procesan todos los registros.
  * **¿Qué transformo?** Cada objeto de venta `v` en su valor monetario llamando a la función auxiliar `valorVenta(v)` (`v.cantidad * v.precio`).
  * **¿Qué acumulo?** En el acumulador `acum` (inicializado en `0`) se va sumando el dinero de cada venta hasta obtener el gran total (`$985.000`).
  * **¿Cómo agrupo?** No aplica (reduce todo el arreglo a un único valor numérico).

#### 2. `unidadesVendidasM(ventas)`
  * **¿Qué recorro?** El arreglo completo `ventas` usando `.reduce()`.
  * **¿Qué filtro?** Ningún elemento; se recorren todas las transacciones.
  * **¿Qué transformo?** De cada objeto `v` se extrae únicamente su propiedad numérica `v.cantidad`.
  * **¿Qué acumulo?** En `acum` (inicializado en `0`) se suman las unidades de cada registro para obtener el total de productos vendidos (`21` unidades).
  * **¿Cómo agrupo?** No aplica (reduce el arreglo a un único número entero).

#### 3. `ventasPorCiudadM(ventas, ciudad)`
  * **¿Qué recorro?** El arreglo completo `ventas` usando `.reduce()`.
  * **¿Qué filtro?** Se filtran únicamente los registros cuya propiedad `v.ciudad` (normalizada con `.trim().toLowerCase()`) coincida exactamente con la `ciudad` buscada también normalizada.
  * **¿Qué transformo?** El texto de entrada `ciudad` y cada `v.ciudad` a minúsculas sin espacios laterales, y cada venta coincidente a su valor monetario mediante `valorVenta(v)`.
  * **¿Qué acumulo?** En `acum` (inicializado en `0`) se suma `valorVenta(v)` únicamente cuando la ciudad coincide; de lo contrario, se conserva el acumulado sin cambios (`: acum`).
  * **¿Cómo agrupo?** No devuelve un objeto agrupado general, sino que filtra y acumula el total para una ciudad específica.

#### 4. `totalPorCiudad(ventas)`
  * **¿Qué recorro?** El arreglo completo `ventas` utilizando `.reduce()`.
  * **¿Qué filtro?** Ningún registro; todos entran en la clasificación.
  * **¿Qué transformo?**
    * Cada nombre de ciudad se normaliza mediante `v.ciudad.trim().toLowerCase()` para unificar variaciones de escritura (ej. `"Bogotá"` y `"Bogotá "` quedan bajo la misma clave `"bogotá"`, y `"Medellín"` con `"medellín"` bajo `"medellín"`).
    * Cada registro `v` se transforma en su valor monetario con `valorVenta(v)`.
  * **¿Qué acumulo?** Dentro de cada clave de ciudad en el objeto acumulador, se suma el valor de la venta actual al subtotal previo (`(grupos[clave] || 0) + valorVenta(v)`).
  * **¿Cómo agrupo?** Se utiliza un objeto vacío `{}` como acumulador inicial (`grupos`), creando dinámicamente una propiedad por cada ciudad normalizada (`{ medellín: 356000, bogotá: 276000, cali: 185000, pereira: 168000 }`).

#### 5. `unidadesPorProducto(ventas)`
  * **¿Qué recorro?** El arreglo completo `ventas` usando `.reduce()`.
  * **¿Qué filtro?** Ningún elemento; se consideran todos los registros del arreglo.
  * **¿Qué transformo?** De cada venta `v` se extrae su nombre (`v.producto`) como clave y su cantidad (`v.cantidad`) como valor numérico a sumar.
  * **¿Qué acumulo?** En cada propiedad del objeto acumulador se van sumando las unidades vendidas de ese producto (`(grupo[v.producto] || 0) + v.cantidad`).
  * **¿Cómo agrupo?** Mediante un objeto vacío `{}` (`grupo`), usando el nombre exacto del producto (`v.producto`) como clave única.

#### 6. `topProductosPorValor(ventas, k)`
 * **¿Qué recorro?**
    1. Primero el arreglo `ventas` con `.reduce()` para consolidar ingresos por producto.
    2. Luego el arreglo de parejas `[producto, total]` generado por `Object.entries(porProducto)` usando `.sort()`, `.slice()` y `.map()`.
  * **¿Qué filtro?** Mediante `.slice(0, k)` se recortan y conservan únicamente los primeros `k` elementos (el Top `k`) después de ordenar.
  * **¿Qué transformo?**
    1. Cada venta `v` en su valor monetario `valorVenta(v)`.
    2. El objeto agrupado `porProducto` en un arreglo de pares `[producto, total]` con `Object.entries()` para poder aplicar `.sort()` sin mutar el arreglo original `ventas`.
    3. Cada pareja ganadora `[producto, total]` en únicamente el texto del nombre del producto usando desestructuración en `.map(([producto]) => producto)`.
  * **¿Qué acumulo?** Durante el `.reduce()` inicial, se acumula el dinero total generado por cada producto en el objeto `porProducto`.
  * **¿Cómo agrupo?** Se agrupa inicialmente en un objeto `{}` usando `v.producto` como clave, antes de convertirlo a arreglo para ordenarlo de mayor a menor (`(a, b) => b[1] - a[1]`).

---

## Reto 4:  Analitica el primer reporte

### Punto 4. Documentación de Errores

#### Incidente 1: Ciudad duplicada en el reporte ("Bogotá aparecía dos veces")

* **Síntoma:** Al generar el consolidado de ventas por ciudad, "Bogotá" aparecía dividida en dos entradas separadas dentro del reporte.
* **Entrada que lo produce:** El arreglo `ventas` de `src/datos.js`, específicamente los registros donde la propiedad `ciudad` tiene espacios en blanco al final, así como diferencias entre mayúsculas y minúsculas.
* **Hipótesis:** La función de agrupación estaba utilizando el valor crudo `v.ciudad` directamente como clave del objeto acumulador sin limpiar espacios laterales ni estandarizar mayúsculas/minúsculas.
* **Prueba realizada:**
  1. Se reprodujo el fallo ejecutando una agrupación sin normalización (`grupos[v.ciudad]`), obteniendo dos claves distintas: `{ "Bogotá": 198000, "Bogotá ": 78000 }`.
  2. Se ejecutó la versión actual `totalPorCiudad(ventas)` sobre el mismo arreglo `ventas`.
* **Causa:** Ausencia de normalización de cadenas de texto (`string`) antes de comparar o asignar claves dinámicas en el objeto acumulador.
* **Corrección:** Se normalizó cada nombre de ciudad utilizando `.trim().toLowerCase()` antes de usarlo como clave en `totalPorCiudad(ventas)`.

#### Incidente 2: Ticket promedio devuelve NaN en un día sin ventas

* **Síntoma:** Al filtrar las ventas de un día específico sin actividad comercial y calcular su ticket promedio, el sistema mostraba NaN (Not a Number) en lugar de $0.
* **Entrada que lo produce:** Un arreglo vacío [] (resultado de filtrar una fecha sin registros, por ejemplo "2026-09-07" o "2026-09-08") o un arreglo donde todos los registros tienen cantidad <= 0 (como el registro id: 8 con cantidad: 0).
* **Hipótesis:** Cuando no existen ventas válidas en el arreglo filtrado, tanto el acumulado de dinero (total) como el contador de ventas válidas (validas) terminan el recorrido en 0. Al ejecutar la división final total / validas, JavaScript evalúa 0 / 0, cuyo resultado matemático indefinido es NaN.
* **Prueba realizada:**
    Se reprodujo el fallo ejecutando una división directa total / validas sobre un arreglo  vacío, confirmando que el retorno es NaN.
    Se ejecutó nuestra implementación actual ticketPromedio(ventas) con dos escenarios borde: un arreglo vacío [] y un arreglo con una venta de cantidad cero [{ cantidad: 0, precio: 42000 }].
* **Causa:** Falta de validación previa para evitar la división entre cero cuando el contador validas es igual a 0.
* **Corrección:** Se incorporó una validación explícita antes de realizar la división en ticketPromedio(ventas), asegurando que si validas === 0 la función retorne 0 directamente.

---

## Reto 5: ¿cuanto cuesta cada reporte?

### Punto 3: Predicciones
n=10
* **totalVendido** serian 10 operaciones porque solo hay visitas
* **ventaMayor** serian 20 operaciones, hay una visita mas una comparacion
* **totalPorCiudad** serian 20 operaciones, hay una visita mas una comparacion

### Punto 4: Ejecucion medir.js
| `(index)` | `tamLote`| `totalVendido` | `ventaMayor` | `totalPorCiudad` |
| :-------- | :------- | :------------- | :----------- | :--------------- |
| `0`       | `100`    | `100`          | `200`        | `100`            |
| `1`       | `1000`   | `1000`         | `2000`       | `1000`           |
| `2`       | `10000`  | `10000`        | `20000`      | `10000`          |
| `3`       | `100000` | `100000`       | `200000`     | `100000`         |


###  Punto 5: funcion complejidad constante
| `(index)` | `tamLote` | `totalVendido` | `ventaMayor` | `totalPorCiudad` | `primeraVenta` |
| :---------| :-------- | :------------- | :----------- | :--------------- | :------------- |
| `0`       | `100`     | `100`          | `200`        | `100`            | `1`            |
| `1`       | `1000`    | `1000`         | `2000`       | `1000`           | `1`            |
| `2`       | `10000`   | `10000`        | `20000`      | `10000`          | `1`            |
| `3`       | `100000`  | `100000`       | `200000`     | `100000`         | `1`            |


### Punto 6: clasificacion funciones

* **Complejidad Constante — O(1) (`primeraVenta`):** El número de operaciones permanece fijo en `1` independientemente de si el arreglo tiene `100` o `100.000` registros, debido a que accede directamente por índice (`ventas[0]`) sin recorrer la estructura.
* **Complejidad Lineal — O(n) (`totalVendido`, `ventaMayor`, `totalPorCiudad`):** El trabajo crece de manera directamente proporcional al tamaño de los datos `n`:
  * `totalVendido` realiza 1n operaciones (1 visita por elemento).
  * `ventaMayor` y `totalPorCiudad` realizan 2n operaciones (1 visita más 1 comparación por elemento). Aunque tienen un factor constante de `2`, en notación Big O ambas pertenecen a la misma clase de crecimiento lineal O(n) por simplificacion.

---

## Reto 6: el reporte se volvio lento

### Punto 2: Traza clientesRecurrentes

#### Traza de `clientesRecurrentes(ventas)` (con 5 ventas)

**Entrada de prueba:** `["C01", "C02", "C03", "C01", "C04"]` 

| Vuelta (`i`) | Cliente `i` | Vuelta (`j`) | Cliente `j` | ¿Iguales? | ¿Nuevo? | Arreglo `recurrentes` | Comp. vuelta |
| :----------- | :---------- | :----------- | :---------- | :-------- | :------ | :-------------------- | :----------- |
| **`i = 0`**  | `"C01"`     | `j = 1`      | `"C02"`     | No        | —       | `[]`                  | `1`          |
|              |             | `j = 2`      | `"C03"`     | No        | —       | `[]`                  | `2`          |
|              |             | `j = 3`      | `"C01"`     | Sí        | Sí      | `["C01"]`             | `3`          |
|              |             | `j = 4`      | `"C04"`     | No        | —       | `["C01"]`             | `4`          |
| **`i = 1`**  | `"C02"`     | `j = 2`      | `"C03"`     | No        | —       | `["C01"]`             | `1` (`5`)    |
|              |             | `j = 3`      | `"C01"`     | No        | —       | `["C01"]`             | `2` (`6`)    |
|              |             | `j = 4`      | `"C04"`     | No        | —       | `["C01"]`             | `3` (`7`)    |
| **`i = 2`**  | `"C03"`     | `j = 3`      | `"C01"`     | No        | —       | `["C01"]`             | `1` (`8`)    |
|              |             | `j = 4`      | `"C04"`     | No        | —       | `["C01"]`             | `2` (`9`)    |
| **`i = 3`**  | `"C01"`     | `j = 4`      | `"C04"`     | No        | —       | `["C01"]`             | `1` (`10`)   |
| **`i = 4`**  | `"C04"`     | *(Fin)*      | —           | —         | —       | `["C01"]`             | `0` (`10`)   |

**Generalización Matemática**
* **Total con 5 ventas:** 4 + 3 + 2 + 1 + 0 = 10 comparaciones
* **Fórmula para `n` ventas:** (n*(n - 1)) /2, lo que corresponde a una complejidad cuadrática O(n^2).

### Punto 4: tiempo de ejecucion

| Tamaño del lote ($n$) | Tiempo de ejecución | Factor de crecimiento vs. paso anterior |
| :-------------------- | :------------------ | :-------------------------------------- |
| `1000`                | `4.681 ms`          | — (Base)                                |                       
| `2000`                | `12.909 ms`         | `~2.76x`                                |
| `4000`                | `47.517 ms`         | `~3.68x`                                |
| `8000`                | `199.74 ms`         | `~4.20x`                                |
| `16000`               | `782.371 ms`        | `~3.92x`                                |

El tiempo sigue como indica la complejidad un comportamiento cuadratico, es decir en este caso donde se duplican las ventas (2n), el tiempo se multiplica por 2^2=4, por eso pasa de 47.5 ms a 199.74ms y sucesivamente

### Punto 5: estimaciones con 100.000 y 1.000.000 ventas
 
 **Con 100.000 ventas** 
   * (100.000 / 16.000 = 6,25) el lote es 6,25 veces mas grande que 16.000 ventas
   * (6,25^2=39,06) por tanto el tiempo de 16.000 se debe multiplicar por 39,06
   * (0,782s * 39,06 =30,5 s) pase el tiempo a segundos y dio como resultado 30,5 segundos para el lote de 100.000 ventas
   * tiempo real de ejecucion: n=100000: 1:04.116 (m:ss.mmm) se explica por includes

 
 **Con 1.000.000 ventas** 
   * (1.000.000 / 100.000 = 10) el lote es 10 veces mas grande que 100.000 ventas
   * (10^2=100) por tanto el tiempo de 100.000 se debe multiplicar por 10
   * (30,5s * 100 =3.050s aprox 50,8 minutos) se demora casi un hora calculando el lote de 1.000.000

### Punto 6: costo oculto de includes
Dentro de los dos ciclos anidados O(n^2), la función ejecuta `!recurrentes.includes(ventas[i].cliente)` cada vez que encuentra una coincidencia. El método `.includes()` realiza una búsqueda secuencial recorriendo el arreglo `recurrentes` elemento por elemento. En un escenario donde existan miles de clientes distintos recurrentes, esa búsqueda interna añade un tercer recorrido lineal O(n) dentro de los dos ciclos, llevando la complejidad del peor caso hasta O(n^3).

### Punto 7: Conclusion ejecutiva para la genrencia
El reporte se vuelve tan lento porque el sistema está revisando las facturas comparando **cada venta contra todas las demás ventas del historial, una por una**. Con una muestra pequeña de mil ventas esto toma apenas unos milisegundos, pero con un historial de cien mil o un millón de ventas, la primera factura se compara contra las 999.999 restantes, la segunda contra 999.998, y así sucesivamente hasta realizar cientos de miles de millones de revisiones repetidas, haciendo que el reporte tarde más de una hora en responder.

---

## Reto 7: Tiempo, memoria y cadena de metodos

### Punto 4: Análisis versiones

| Métrica / Aspecto           | `totalCiudadCadena(ventas, ciudad)`         | `totalCiudadUnaPasada(ventas, ciudad)`         |
| :-------------------------- | :------------------------------------------ | :--------------------------------------------- |
| Implementación              | .map() -> .filter() -> .map() -> .reduce()  | Ciclo único `for...of` con acumulador numérico |
| Igualdad(10.000 ventas)     | Coincide exactamente (`OK`)                 | Coincide exactamente (`OK`)                    |
| Recorridos completos        | 4 recorridos                                | 1 recorrido                                    |
| Arreglos nuevos creados     | 3 arreglos intermedios en memoria           | 0 arreglos intermedios                         |
| Complejidad Temporal        | O(4n) = O(n) (Lineal)                       | O(n) (Lineal)                                  |
| Complejidad Espacial        | O(n) (Memoria proporcional a los datos)     | O(1) (Memoria constante)                       |


### Punto 5:  Simplificación de Constantes en Big O:

Aunque `totalCiudadCadena` realiza cuatro recorridos sobre los datos (4n operaciones) y `totalCiudadUnaPasada` realiza únicamente uno (1n operaciones), ambas tienen complejidad temporal O(n) porque la notación Big O mide la tasa de crecimiento asintótica del algoritmo a medida que el volumen de datos n crece hacia el infinito, no el tiempo exacto en milisegundos.

Según las reglas de simplificación de Big O, las constantes multiplicativas se eliminan: tanto 4n como 1n crecen en proporción directa (lineal) respecto al tamaño de entrada n. Sin embargo, en la práctica, eliminar esos recorridos redundantes reduce la carga de CPU y evita reservar memoria extra.

### Punto 6: Clasificación Espacial de las Funciones de analitica.js

|                   Función                | C. Espacial  | Justificación del Consumo de Memoria Adicional                                       |
| :--------------------------------------- | :------------| :------------------------------------------------------------------------------------|
| `totalVendido` / `totalVendidoM`         | O(1)         | Solo utiliza un acumulador numérico simple en memoria.                               |
| `unidadesVendidas` / `unidadesVendidasM` | O(1)         | Solo utiliza un contador numérico entero.                                            |
| `ventaMayor`                             | O(1)         | Solo guarda una referencia al objeto con mayor valor encontrado.                     |
| `ticketPromedio`                         | O(1)         | Solo mantiene dos contadores numéricos (total y validas).                            |
| `ventasPorCiudad` / `ventasPorCiudadM`   | O(1)         | Solo almacena el texto normalizado buscada y un acumulador numérico.                 |
| `ventasDelDia`                           | O(1)         | Solo utiliza un acumulador numérico para el día consultado.                          |
| `totalCiudadUnaPasada`                   | O(1)         | Recorre el arreglo original sin crear copias ni estructuras auxiliares.              |
| `totalCiudadCadena`                      | O(n)         | 3 arreglos intermedios.                                                              |
| `totalPorCiudad`                         | O(n)         | Crea un objeto agrupador con una clave por cada ciudad distinta                      |
| `unidadesPorProducto`                    | O(n)         | Crea un objeto diccionario con una entrada por cada producto distinto                |
| `topProductosPorValor`                   | O(n)         | Crea el objeto agrupador y un nuevo arreglo de parejas, antes de ordenar y recortar. |
| `clientesRecurrentes`                    | O(n)         | Almacena un arreglo con identificadores de clientes.                                 |



### Punto 7: Decision version

Se decide conservar `totalCiudadUnaPasada` como la implementación oficial en el motor (`src/analitica.js`). Aunque la versión encadenada (`totalCiudadCadena`) resulta expresiva, la versión de una sola pasada ofrece una lectura igual de clara y directa con `for...of`, mientras que es más rápida en tiempo real y consume memoria constante O(1) al no instanciar arreglos intermedios, un factor crítico dado que el servidor del marketplace opera con recursos de memoria RAM limitados.

---

## Reto 9: clientes recurrentes en tiempo lineal

### Punto 1: Metodo de la sesion 

1. **Entender**:
Entrada: arreglo ventas de objetos de transacción.
Salida: Un arreglo de textos (string[]) con los códigos de los clientes que realizaron más de una compra (> 1), sin repetir códigos en el resultado.
Restricciones: El marketplace exige responder en menos de 1 segundo con 100.000 ventas. No se debe mutar el arreglo original ventas.
  
2. **Ejemplos y casos borde**:
Normal: ["C01", "C02", "C01", "C03", "C01"]["C01"] (aunque compró 3 veces, aparece 1 sola vez).
Caso borde 1 (arreglo vacío []): => [].
Caso borde 2 (1 sola venta ["C01"] o todos compran 1 sola vez): => [].
Caso borde 3 (variaciones de escritura): " c01 " y "C01" deberían normalizarse con .trim().toUpperCase().

3. **Fuerza bruta y su complejidad**:La versión original clientesRecurrentes usa dos ciclos for anidados más .includes() interno, lo que da O(n^2) en promedio y O(n^3) en el peor caso (tardó 64.1 s con 100.000, incumpliendo el límite de < 1 s).

4. **Idea de optimización**:Eliminar el ciclo interno sustituyendo las búsquedas repetidas por estructuras con acceso promedio O(1): primero con dos Set (vistos y recurrentes) y luego con un Map de conteo de frecuencias (comprasPorCliente), logrando tiempo lineal O(n) a cambio de memoria adicional O(n).

### Punto 5: Medicion de versiones

| Tamaño del Lote ($n$) | `clientesRecurrentes` O(n^2)   | `clientesRecurrentesSet` (O(n)) | `comprasPorCliente` con `Map` (O(n)) |
| :-------------------- | :----------------------------- | :-------------------------------| :------------------------------------|
| **`1.000` ventas**    | `2.648 ms`                     | `0.323 ms`                      | `0.210 ms`                           |
| **`10.000` ventas**   | `377.235 ms`                   | `1.655 ms`                      | `1.035 ms`                           |
| **`100.000` ventas**  | `48.286 s` (`48.286 ms`)       | `18.338 ms`                     | `15.235 ms`                          |

### Punto 6: Analisis intercambio tiempo vs memoria
1. **Reducción de complejidad temporal:** La versión original comparaba cada transacción contra el resto del historial mediante ciclos anidados y realizaba búsquedas secuenciales con `.includes()`. Esto provocaba que con `100.000` ventas tardara `48,286 segundos`, incumpliendo el requisito del marketplace de responder en menos de un segundo.
Al migrar a estructuras basadas en tablas *hash* (`Set` y `Map`), las búsquedas e inserciones pasaron a ejecutarse en tiempo constante promedio O(1), reduciendo el tiempo de procesamiento para `100.000` ventas a `18,338 ms` con `Set` y `15,235 ms` con `Map`.

2. **Costo en complejidad espacial (O(n) en memoria auxiliar):** Para lograr esta ganancia en velocidad de CPU, se sacrificó memoria RAM adicional mediante estructuras auxiliares proporcionales a la cantidad de clientes únicos (O(k)):
  * En `clientesRecurrentesSet`: dos conjuntos (`vistos` y `recurrentes`) más el arreglo final.
  * En `comprasPorCliente`: un `Map` (`conteo`) para registrar la frecuencia por cliente y el arreglo `recurrentes` de salida.

3. **Criterio de selección y arquitectura (`Map` vs. `Set`):**
Aunque tanto `Set` como `Map` cumplen ampliamente con el límite de `< 1 s`, la implementación con `Map` ofrece una ventaja estratégica para el negocio: además de identificar clientes recurrentes, almacena el conteo exacto de compras por cliente. Separar la obtención del `Map` de frecuencias de la extracción de recurrentes permite reutilizar esa estructura para otros indicadores comerciales (como clientes de compra única o segmentos frecuentes) sin volver a recorrer el historial de ventas.

---

## Reto 10: Combos de regalo y frecuencia

### Punto 2: fuerza bruta
**Estrategia utilizada:** Búsqueda exhaustiva mediante dos ciclos `for` anidados. El ciclo externo (`i`) selecciona un producto base y el ciclo interno (`j = i + 1`) lo compara contra todos los productos siguientes del catálogo para verificar si la suma de sus precios coincide exactamente con el valor de la tarjeta regalo.

**Complejidad Temporal — O(n^2):** Para un catálogo de n productos, en el peor caso (cuando la combinación está al final o no existe solución y la función devuelve `null`), el algoritmo realiza {n(n - 1)}/2 comparaciones.

**Complejidad Espacial — O(1):** No crea estructuras de datos auxiliares que crezcan con el tamaño de la entrada; únicamente utiliza variables escalares para los índices (`i`, `j`) y devuelve un arreglo fijo de dos elementos al encontrar coincidencia.

### Punto 4: Traza comboRegaloMap(catalogo, 87000)

| Paso | Producto evaluado (`p.producto`) | `p.precio` | `falta = 87000 - p.precio` | ¿`vistos.has(falta)`? | Acción en `vistos` / Retorno                                |
| :--- | :--------------------------------| :--------- | :------------------------- | :---------------------| :---------------------------------------------------------- |
| `1`  | `Origen Nariño 250 g`            | `26000`    | `61000`                    | ❌ No (`false`)       | `vistos.set(26000, "Origen Nariño 250 g")`                  |
| `2`  | `Origen Huila 500 g`             | `42000`    | `45000`                    | ❌ No (`false`)       | `vistos.set(42000, "Origen Huila 500 g")`                   |
| `3`  | `Origen Sierra 500 g`            | `45000`    | `42000`                    | ✅ Sí (`true`)        | **Retorna `["Origen Huila 500 g", "Origen Sierra 500 g"]`** |

### Punyo 5: productoEstrellaPorCiudad
**Regla de desempate en `productoEstrellaPorCiudad(ventas)`:** Para determinar el producto con mayor frecuencia dentro de cada ciudad se utiliza comparación estricta (`cantidad > maxApariciones`). En caso de empate entre dos o más productos con la misma cantidad máxima de apariciones, conserva el puesto el primer producto en alcanzar dicha frecuencia según el orden cronológico del historial de venta

### Punto 7: Analisis de la complejidad nuevas funciones

| Función       | Estructura Principal | C. Temporal | C. Espacial | Justificación Técnica                                                                        |
| :-------------| :------------------- | :---------- | :-----------| :------------------------------------------------------------------------------------------- |
| comboRegaloMap| `Map` (`vistos`)     | O(n)        | O(n)        | Recorre el catálogo una única vez. En cada iteración calcula el faltante y consulta `vistos.has(falta)` en tiempo constante promedio O(1), evitando los ciclos anidados O(n^2) de la versión de fuerza bruta. |
| productoEstrellaPorCiudad| `Map` anidado (`ciudad => Map(producto => conteo)`) | O(n) | O(n)    | Realiza una primera pasada lineal sobre las n ventas para agrupar por ciudad normalizada y contar apariciones de productos en O(1). Luego recorre las c ciudades y sus p productos únicos para hallar el máximo de cada grupo. |
| primerClienteUnico| `Map` (`conteo`) | O(n)       | O(n)  | Ejecuta dos recorridos secuenciales no anidados sobre `ventas`: el primero (O(n)) registra la frecuencia de compras de cada cliente en `conteo`, y el segundo (O(n)) consulta `conteo.get(v.cliente) === 1` en O(1) hasta retornar el primer cliente único. Total: O(n) + O(n) = O(n) |

**Casos borde:**
1. **Sin solución posible:**
    * En `comboRegaloMap`, si ningún par de productos distintos suma el valor de la tarjeta regalo (ej. `$50.000`), el ciclo finaliza y retorna `null`.
    * En `primerClienteUnico`, si todos los clientes compraron más de una vez, el segundo recorrido termina sin coincidencias y retorna `null`.
2. **Arreglo vacío (`[]`):**
    * `comboRegaloMap([], valor)` -> `null`.
    * `productoEstrellaPorCiudad([])` -> `[]` (arreglo vacío sin ciudades).
    * `primerClienteUnico([])`-> `null`.
3. **Normalización y duplicados propios:**
    * En `comboRegaloMap`, la consulta `vistos.has(falta)` se ejecuta antes de `vistos.set(p.precio, p.producto)` para impedir que un producto que cueste exactamente la mitad del bono se empareje consigo mismo.
    * En `productoEstrellaPorCiudad`, `v.ciudad.trim().toLowerCase()` unifica variaciones de formato en ciudad.


---

## Reto 11: La mejor racha y el presupuesto exacto

### Punto 1: mejorSemanaBruta
**Estrategia utilizada:** Dos ciclos `for` anidados. El ciclo externo (`i`) recorre cada posible día de inicio válido desde `0` hasta `dias.length - k`, y por cada posición el ciclo interno (`j`) reinicia `sumaActual = 0` y vuelve a sumar los `k` días consecutivos desde cero (`j = i` hasta `i + k - 1`), comparando cada bloque contra `mejorSuma`.

**Complejidad Temporal — O(n*k) (o O(n^2) en el peor caso cuando k = n):**
Para un arreglo de n días y una ventana de tamaño k, el ciclo externo evalúa n - k + 1 ventanas posibles y el ciclo interno ejecuta exactamente k sumas en cada una, realizando (n - k + 1), k operaciones en total.

**Complejidad Espacial — O(1) (Constante):**
No crea arreglos intermedios ni estructuras auxiliares cuyo tamaño dependa de la entrada; únicamente utiliza variables numéricas escalares y retorna un objeto fijo de dos valores.

### Punto 3: Dibujo ventana deslizable

`ventasDiarias`= `[320, 410, 280, 390, 510, 620, 700, 300, 290, 450, ...]`
`k = 7`
 

```text
Índice:     0     1     2     3     4     5     6     7     8     9
Valor:   [ 320 | 410 | 280 | 390 | 510 | 620 | 700 | 300 | 290 | 450 ]

1. Ventana inicial (inicio = 0 | índices 0..6):
         [ 320 | 410 | 280 | 390 | 510 | 620 | 700 ]
          └────────────── Total: 3230 ────────────┘

2. Deslizamiento 1 (inicio = 1 | índices 1..7):
          -320   [ 410 | 280 | 390 | 510 | 620 | 700 | 300 ]  (+300)
         (sale)   └────────────── Total: 3210 ────────────┘   (entra)
                  Cálculo: 3230 + 300 - 320 = 3210

3. Deslizamiento 2 (inicio = 2 | índices 2..8):
                -410   [ 280 | 390 | 510 | 620 | 700 | 300 | 290 ]  (+290)
               (sale)   └────────────── Total: 3090 ────────────┘   (entra)
                        Cálculo: 3210 + 290 - 410 = 3090
```


### Punto 4: comparacion versiones mejorSemana

Mejor semana septiembre: OK -> { inicio: 23, total: 3670 }
Fuerza Bruta 100k días: 1.278ms
Ventana Deslizante 100k días: 0.483ms
Coincidencia 100.000 días: OK -> { inicio: 40829, total: 5259 }

**Análisis de Resultados**
1. **Exactitud verificada:** Ambas implementaciones entregaron exactamente el mismo índice de inicio y total máximo tanto en el mes de septiembre como en el arreglo masivo de `100.000` registros aleatorios.
2. **Ganancia de velocidad (Fuerza Bruta vs. Ventana Deslizante):** Incluso con una ventana relativamente pequeña (k = 7), la ventana deslizante tardó 0.483 ms, reduciendo el tiempo a menos de la mitad frente a los 1.278 ms de la fuerza bruta (~2.6 veces más rápida).

### Punto 6: Traza de Dos Punteros `parMasCercano(CATALOGO, 100000)`

**Paso previo (Ordenamiento ascendente por `.precio`):**
  `[18.000 (Filtros), 26.000 (Nariño 250g), 42.000 (Huila 500g), 45.000 (Sierra 500g), 79.000 (Huila 1kg), 95.000 (Prensa), 120.000 (Molino)]`
  *(Índices: `0` al `6`)*

| Paso | `izq` (Producto y precio) | `der` (Producto y precio) | `suma` | ¿`suma <= 100.000`? | `mejorSuma` / `mejorPar` | Movimiento y Justificación |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | `0`: Filtros (`$18.000`) | `6`: Molino (`$120.000`) | `$138.000` | ❌ No (`> 100.000`) | `-1` / `null` | **`der--`** (`6 -> 5`): La suma excede el presupuesto; se retrocede el puntero derecho para reducir el costo total. |
| **2** | `0`: Filtros (`$18.000`) | `5`: Prensa (`$95.000`) | `$113.000` | ❌ No (`> 100.000`) | `-1` / `null` | **`der--`** (`5 -> 4`): Aún supera `$100.000`; se sigue bajando el precio desde la derecha. |
| **3** | `0`: Filtros (`$18.000`) | `4`: Huila 1kg (`$79.000`) | **`$97.000`** | ✅ **Sí (`<= 100.000`)** | **`$97.000`** (`[Filtros, Huila 1kg]`) | **`izq++`** (`0 -> 1`): Pareja válida y nuevo máximo (`97.000 > -1`). Se avanza el puntero izquierdo buscando acercarse aún más a `$100.000`. |
| **4** | `1`: Nariño (`$26.000`) | `4`: Huila 1kg (`$79.000`) | `$105.000` | ❌ No (`> 100.000`) | `$97.000` (`[Filtros, Huila 1kg]`) | **`der--`** (`4 -> 3`): Se pasó del límite (`105.000 > 100.000`); se reduce el puntero derecho. |
| **5** | `1`: Nariño (`$26.000`) | `3`: Sierra (`$45.000`) | `$71.000` | ✅ Sí (`<= 100.000`) | `$97.000` *(sin cambio)* | **`izq++`** (`1 -> 2`): Es válida, pero `$71.000 < $97.000` (no supera el mejor par guardado). Se avanza `izq` para aumentar la suma. |
| **6** | `2`: Huila 500g (`$42.000`) | `3`: Sierra (`$45.000`) | `$87.000` | ✅ Sí (`<= 100.000`) | `$97.000` *(sin cambio)* | **`izq++`** (`2 -> 3`): Válida, pero `$87.000 < $97.000`. Al avanzar `izq` a `3`, `izq === der` y termina el ciclo `while (izq < der)`. |

* **Resultado retornado:** `[{ producto: 'Filtros de papel x100', precio: 18000 }, { producto: 'Origen Huila 1 kg', precio: 79000 }]` (Total: **`$97.000`**).

### Punto 7:  Clasificación de Complejidad Algorítmica

| Función                                | Técnica | Complejidad Temporal | Complejidad Espacial | Justificación Técnica |
| :--------------------------------------| :--- | :--- | :--- | :--- |
| **`mejorSemanaBruta(dias, k)`**        | Fuerza bruta (ciclos anidados) | **O(n\k)** | **O(1)** | Evalúa cada uno de los $n - k + 1$ bloques posibles recalculando desde cero las k sumas internas en cada desplazamiento. Solo usa variables escalares. |
| **`mejorSemana(dias, k)`**             | Ventana deslizante de tamaño fijo | **O(n)** | **O(1)** | Calcula la suma inicial de los primeros k elementos (O(k)) y desliza la ventana hasta el final en un único recorrido (O(n - k)), actualizando el total en O(1). |
| **`parMasCercano(catalogo, presupuesto)`** | Ordenamiento + Dos punteros | **O(n\log n)** | **O(n)** | Ordenar una copia del arreglo con `.sort()` cuesta O(n \log n) y crea una copia de tamaño n en memoria; posteriormente, el recorrido convergente de los punteros `izq` y `der` toma O(n). |

---

## Reto 12: Analítica Café Origen

### Punto 6: Evolución del Producto 

1. **Etapa 1 — La Base (`v0.1` | MiniRetos 1 a 4):**
   Se estructuró el modelo de datos comercial (`src/datos.js`), se auditaron casos borde (espacios laterales, mayúsculas/minúsculas y cantidades en cero), se implementaron los indicadores base con ciclos y métodos funcionales (`src/analitica.js`) y se construyó el primer informe ejecutivo formateado en consola (`src/reporte.js`).
2. **Etapa 2 — La Evidencia (`v0.2` | MiniRetos 5 a 8):**
   Se instrumentaron las funciones para contar operaciones reales, se clasificaron por complejidad temporal y espacial ($O(1)$, $O(n)$, $O(n^2)$), se construyó el generador de datos sintéticos (`src/generador.js`) y se detectó el cuello de botella crítico en `clientesRecurrentes` ($O(n^2)$ / peor caso $O(n^3)$ con `.includes()`), además de evaluar el impacto en memoria de los encadenamientos de métodos.
3. **Etapa 3 — La Estrategia y Lanzamiento (`v1.0` | MiniRetos 9 a 12):**
   Se aislaron las soluciones optimizadas en `src/optimizadas.js` reemplazando búsquedas exhaustivas por estructuras *hash* (`Set` y `Map`), ventana deslizante y dos punteros, reduciendo el tiempo de ejecución con `100.000` ventas de **`64,12 s` (`v0.1`) a `111,85 ms` (`v1.0`)** y empaquetando el motor final listo para producción.

#### Resumen de Construcción por MiniReto y Estrategias de Optimización

| MiniReto | Qué se construyó | Problema resuelto / Cuello de botella | Estrategia de resolución y complejidad |
| :--- | :--- | :--- | :--- |
| **1. Primer tueste** | `src/datos.js`, `src/explorar.js`, diccionario de datos y casos borde. | Datos crudos con ciudades inconsistentes (`"medellín"`, `"Bogotá "`) y ventas con `cantidad: 0`. | Auditoría inicial por índice ($O(1)$) y reglas de normalización (`.trim().toLowerCase()`). |
| **2. Los números del día** | Indicadores imperativos en `src/analitica.js` (`totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`). | División por cero (`NaN`) en días sin ventas válidas y comparación de objetos completos. | Recorrido único `for...of` ($O(n)$ tiempo, $O(1)$ espacio) con cláusula de guarda `validas === 0`. |
| **3. Del ciclo al método** | Versiones funcionales (`totalVendidoM`, `totalPorCiudad`, `unidadesPorProducto`, `topProductosPorValor`) y `src/verificar.js`. | Necesidad de agrupar categorías dinámicas y ordenar rankings sin mutar `ventas`. | Acumulación en diccionario `{}` en una pasada ($O(n)$) + `Object.entries().sort().slice()` ($O(n \log n)$). |
| **4. Analítica: el primer reporte** | `src/reporte.js` (`v0.1`), `ventasDelDia` y bitácora de incidentes. | Duplicación de `"Bogotá"` y caída por `NaN` en fechas sin movimiento. | Formateo monetario (`toLocaleString("es-CO")`), alineación con `.padEnd()`/`.padStart()` y pruebas de regresión. |
| **5. ¿Cuánto cuesta cada reporte?** | Instrumentación de operaciones (`medir.js`) y `primeraVenta`. | Desconocimiento del costo real de operaciones al escalar `n` de `100` a `100.000`. | Conteo empírico de visitas/comparaciones y clasificación asintótica Big O ($O(1)$ vs. $O(n)$). |
| **6. El reporte se volvió lento** | `src/generador.js`, `clientesRecurrentes` y pruebas de estrés hasta `100.000` ventas. | Explosión de tiempo (`64,12 s` en `100k` ventas) por ciclos anidados + `.includes()`. | Diagnóstico de complejidad cuadrática $O(n^2)$ / peor caso $O(n^3)$ y proyección de riesgo a 1 millón de ventas. |
| **7. Tiempo, memoria y cadena de métodos** | Comparación `totalCiudadCadena` vs. `totalCiudadUnaPasada` y tabla espacial. | Creación de 3 arreglos intermedios innecesarios al encadenar `.map().filter().map().reduce()`. | Consolidación en una sola pasada `for...of`: mantiene $O(n)$ en tiempo y baja memoria de $O(n)$ a **$O(1)$**. |
| **8. Consolidación de evidencia (`v0.2`)** | `RENDIMIENTO.md` con inventario, proyecciones a `1.000.000` y plan de optimización. | Priorización de riesgos de CPU y RAM antes de refactorizar el motor. | Matriz de riesgo técnico y diseño previo de mapa de frecuencias antes de tocar código productivo. |
| **9. Clientes recurrentes en tiempo lineal** | `clientesRecurrentesSet` y `comprasPorCliente` en `src/optimizadas.js`. | Eliminar el bloqueo de `48-64 s` en `100.000` ventas exigido por el marketplace (`< 1 s`). | **Patrón de duplicados (`Set`) y conteo de frecuencias (`Map`)**: búsquedas en $O(1)$ promedio, bajando a **$O(n)$** (`~15-18 ms`). |
| **10. Combos de regalo y frecuencia** | `comboRegaloMap`, `productoEstrellaPorCiudad` y `primerClienteUnico`. | Búsqueda de parejas exactas ($O(n^2)$) y rankings por ciudad sin múltiples barridos. | **Patrón de complemento (`Map`)** para suma exacta en **$O(n)$**, **`Map` anidado** por ciudad ($O(n)$) y doble barrido lineal ($O(n)$). |
| **11. La mejor racha y presupuesto exacto** | `mejorSemana` (ventana deslizante) y `parMasCercano` (dos punteros). | Recálculo repetido de sumas semanales ($O(n \cdot k)$) y búsqueda de pareja óptima bajo tope de presupuesto. | **Ventana deslizante de tamaño fijo** ($O(n)$ tiempo, $O(1)$ espacio) y **ordenamiento + dos punteros convergentes** ($O(n \log n)$). |
| **12. Analítica Café Origen `v1.0`** | Integración CLI en `src/reporte.js` (`process.argv`), `RENDIMIENTO.md` final, `README.md` y lanzamiento `v1.0`. | Unificar datos reales y sintéticos en un solo comando sin ninguna función $O(n^2)$ activa. | Arquitectura modular (`analitica.js` + `optimizadas.js`), `totalesPorDia` ($O(n + d \log d)$) y ejecución completa de `100k` ventas en **`111,85 ms`**. |

