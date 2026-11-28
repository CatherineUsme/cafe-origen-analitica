# Café Origen — Motor de Analítica de Ventas (`v1.0`)

## ¿Qué es el proyecto?

**Café Origen Analítica (`v1.0`)** es una aplicación de consola desarrollada en **JavaScript (Node.js)** diseñada para procesar, limpiar, auditar y analizar las transacciones comerciales de la empresa **Café Origen**.

El motor permite ejecutar un reporte ejecutivo completo tanto sobre los registros históricos reales del Día 1 como sobre lotes sintéticos de alto volumen (por ejemplo, `10.000` o `100.000` ventas) en menos de medio segundo, garantizando que todas las funciones activas operen en tiempo lineal $O(n)$ o cuasi-lineal $O(n \log n)$ sin bloqueos por complejidad cuadrática.

---

## Estructura del Proyecto

```text
cafe-origen-analitica/
├── src/
│   ├── analitica.js     # Módulo con los indicadores base (ciclos y métodos funcionales)
|   |── catalogo.js      # Catálogo oficial de productos y precios de Café Origen (única fuente de verdad)
│   ├── datos.js         # Arreglo con los registros históricos reales del Día 1
│   ├── explorar.js      # Script de auditoría e inspección inicial de los datos
│   ├── generador.js     # Generador de lotes sintéticos de n ventas para pruebas de estrés
│   ├── medir.js         # Mediciones de  operaciones y tiempos
│   ├── optimizadas.js   # Módulo de algoritmos optimizados O(n) y O(n log n) (Set, Map, ventana deslizante, dos punteros)
│   |── reporte.js       # Punto de entrada CLI: genera el informe ejecutivo de 10 secciones en consola
│   └── verificar.js     # Script de pruebas cruzadas ("OK" / "DIFERENTE") y casos borde
├── RENDIMIENTO.md       # Inventario de complejidades, proyecciones y comparación v0.1 vs. v1.0
├── bitacora.md          # Documentación técnica, trazas paso a paso, depuración y cierre de la semana
└── README.md            # Documentación general y guía de uso del producto
```

---

## Cómo ejecutar el proyecto

### 1. Requisitos previos
* Tener instalado **Node.js**. Puedes verificarlo ejecutando en tu terminal:
  ```bash
  node -v
  ```

### 2. Ejecución desde la terminal (Recomendado)
1. Abre la carpeta raíz del proyecto (`cafe-origen-analitica`) en **Visual Studio Code**.
2. Abre la terminal integrada (`Ctrl + ñ` o `Ctrl + \``).
3. Ejecuta el comando según el modo de análisis que necesites:

* **Reporte ejecutivo con los datos reales del Día 1:**
  ```bash
  node src/reporte.js
  ```
* **Reporte ejecutivo con simulación de `n` ventas generadas (ej. `10.000` o `100.000`):**
  ```bash
  node src/reporte.js 100000
  ```
* **Pruebas de verificación cruzada y casos borde:**
  ```bash
  node src/verificar.js
  ```


### 3. Ejecución con botón Play en VS Code (Alternativa)
Si usas la extensión **Code Runner** en Visual Studio Code:
1. Abre el archivo que deseas ejecutar (`src/reporte.js`) y guarda los cambios (`Ctrl + S`).
2. Verifica que no tengas ningún fragmento de texto seleccionado en el editor.
3. Haz clic en el ícono de **Play (`▶`)** en la esquina superior derecha. *(Nota: este modo ejecuta `src/reporte.js` sin argumentos, usando los datos reales de `src/datos.js`)*.

---

## ¿Qué preguntas de negocio responde?

El informe ejecutivo (`src/reporte.js`) transforma las transacciones crudas en 9 bloques de decisión comercial formateados en pesos colombianos (`COP`):

1. **Resumen general:** ¿Cuánto dinero ingresó en total, cuántas unidades se despacharon, cuál fue la venta individual más alta y cuál es el ticket promedio efectivo (excluyendo ventas con `cantidad <= 0`)?
2. **Ventas por ciudad:** ¿Cómo se distribuyen los ingresos entre Medellín, Bogotá, Cali y Pereira?
3. **Unidades por producto:** ¿Cuántas unidades se vendieron de cada referencia del catálogo?
4. **Top 3 productos por valor:** ¿Cuáles son los 3 productos que mayor facturación generaron?
5. **Clientes recurrentes (`Set`, $O(n)$):** ¿Cuántos y cuáles clientes realizaron más de una compra en el historial?
6. **Producto estrella por ciudad (`Map` anidado, $O(n)$):** ¿Cuál es el producto más solicitado en cada ciudad?
7. **Combos de regalo sugeridos (`Map` $O(n)$ y Dos Punteros $O(n \log n)$):** ¿Qué pareja de productos suma exactamente `$87.000` para tarjeta regalo y cuál es la pareja más cercana sin pasarse de un presupuesto de `$100.000`?
8. **Cliente para cupón (`Map`, $O(n)$):** ¿Quién es el primer cliente con compra única en el historial para enviarle un incentivo de recompra?
9. **Mejor semana de ventas (Ventana deslizante, $O(n)$):** ¿Cuál fue la racha de 7 días consecutivos con mayor facturación y en qué rango de fechas ocurrió?

---

## Arquitectura de Módulos de Cálculo

* **`src/analitica.js`:** Contiene las funciones base de agregación, filtrado y ordenamiento (`totalVendidoM`, `unidadesVendidasM`, `ventaMayor`, `ticketPromedio`, `totalPorCiudad`, `unidadesPorProducto`, `topProductosPorValor` y `ventasDelDia`).
* **`src/optimizadas.js`:** Contiene las funciones escalables de alta velocidad (`clientesRecurrentesSet`, `comprasPorCliente`, `comboRegaloMap`, `productoEstrellaPorCiudad`, `primerClienteUnico`, `totalesPorDia`, `mejorSemana` y `parMasCercano`). 
* Los detalles de medición y comparación `v0.1` vs. `v1.0` se encuentran documentados en [`RENDIMIENTO.md`](./RENDIMIENTO.md).