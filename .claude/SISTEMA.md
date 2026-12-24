# El sistema Coffee Control: notas para mejorar la landing

Revisión del 24 de diciembre de 2026, con la cuenta demo, en rol administrador y sobre la bodega «CAFE 2025». Fue de solo lectura: no se guardó, editó, anuló ni liquidó nada, y no se abrió caja.

**Las capturas son referencia, no contenido.** Sirven para entender el producto y diseñar algo propio a partir de él. No se publican en la landing. Por eso cada vista termina con la idea que vale la pena recrear y la sección donde encaja.

Dos convenciones:

- Las cifras van en formato colombiano (1.250 kg; 92,01). El sistema las escribe al revés (1,250 Kg; 92.01).
- Lo marcado con *(código)* se leyó en los scripts de la página y no se probó en pantalla.

Contenido: [1. El sistema en breve](#1-el-sistema-en-breve) · [2. El recorrido de un lote](#2-el-recorrido-de-un-lote) · [3. Cálculos automáticos](#3-cálculos-automáticos) · [4. Vista por vista](#4-vista-por-vista) · [5. Reemplazo de «Así se ve por dentro»](#5-reemplazo-de-así-se-ve-por-dentro) · [6. Diferencias con la landing](#6-diferencias-entre-la-landing-y-el-sistema) · [7. Lenguaje visual](#7-lenguaje-visual-del-sistema) · [8. Capturas](#8-capturas) · [9. Alcance y límites](#9-alcance-y-límites-de-la-revisión)

---

## 1. El sistema en breve

Es una aplicación web para comprar, medir, pagar, transformar y vender café. Todo gira alrededor del **ingreso**: cada entrega recibe un número de guía, y a ese número se le van sumando el análisis, la taza, la liquidación, la venta y el despacho. La información se separa por bodega y los permisos se asignan por rol y módulo.

| Grupo del menú | Módulos |
|---|---|
| General | Inicio, Ingreso de bodegas, Liquidación |
| Ingresos | Análisis, Laboratorio, Tulas y costales, Historial ingresos, Kardex Ingresos, Anuncios Café |
| Operación | Silo, Trilla, Ventas (registrar, historial y despacho), Anuncios ventas, Precios, Envío de despachos, Traslados de Café |
| Reportes | Reporte diario, Reportes |
| Administración | Caficultores, Gastos, Usuarios, Clientes, Registro de bodegas, Configuraciones |

---

## 2. El recorrido de un lote

### Un caso real de la cuenta demo

El Kardex guarda la historia completa del ingreso N.° 457, del 11 de diciembre de 2026. Pasaron 22 minutos entre el primer registro y el último.

| Hora | Paso | Registro | Qué quedó anotado | Inventario de la línea Verde |
|---|---|---|---|---|
| 2:55 p. m. | Ingreso | N.° 457 | 2.895 kg brutos, 1 kg de destare, 2.894 kg netos, 2 tulas | 28.021 → 30.915 kg |
| 2:58 p. m. | Análisis | N.° 597 | Factor 75,00 | Igual |
| 2:59 p. m. | Laboratorio | N.° 82 | Puntaje 82,5 con 4 catadores, sin defectos | Igual |
| 3:14 p. m. | Liquidación | N.° 430 | $25.946.620 | Igual |
| 3:16 p. m. | Silo (café verde) | N.° 75 | El lote entra al registro de verde | Igual |
| 3:17 p. m. | Despacho | N.° 110 | Salen 2.894 kg | 30.915 → 28.021 kg |

### Los cinco pasos

1. **Ingreso, en la bodega.** Se busca al caficultor, se elige la línea y se escriben las tulas, los costales y el peso bruto. El sistema descuenta el empaque y entrega el peso neto. Sale una guía numerada y un tiquete.
2. **Análisis, en calidad.** Con el número de guía se escriben los gramos de la muestra. El sistema calcula el factor de rendimiento y los porcentajes de merma, broca, exportación y pasilla.
3. **Laboratorio, en la mesa de catación.** El catador pone diez notas de 6 a 10. El sistema dibuja el radar, saca el puntaje y resta 2 puntos por cada defecto.
4. **Liquidación, en la caja.** Con la caja abierta, se elige el ingreso. El sistema toma el precio base de la línea, lo ajusta por el factor, multiplica por el peso neto y aplica descuentos, cargos y retención. Se paga en efectivo o por banco, en uno o dos pagos, y se pueden cruzar anticipos y saldo a favor.
5. **Venta y despacho.** Se eligen lotes por rango de taza y de factor. El sistema muestra el promedio del factor y el precio de compra ponderado. Luego se asigna el precio de venta, se factura y se despacha, completo o por partes.

Entre el pago y la venta el café puede pasar por **Silo** (de verde a seco, con merma, costos y patios) o por **Trilla** (de seco a excelso y subproductos como ripio y mallas). Cada paso queda en el Kardex.

Ejemplo de venta: la AS140 junta 4 lotes y suma 1.268 kg. El precio de compra ponderado es $40.526,19 por kg, o $5.065.773,85 por carga.

---

## 3. Cálculos automáticos

| Cálculo | Fórmula del sistema | Comprobado con |
|---|---|---|
| Destare de tulas o costales | Cantidad × gramos por unidad, redondeado a kg | 20 tulas × 600 g = 12 kg |
| Destare por humedad | Peso bruto × porcentaje. Opcional y solo para la línea Mojado | *(código)* |
| Peso neto | Peso bruto − destares | 1.262 − 12 = 1.250 kg |
| Factor de rendimiento (RV) | Peso de la muestra × 70 ÷ almendra sana | 250 g y 190,2 g dan 92,01 |
| % Merma | (Muestra − almendra sana − pasillas − broca) ÷ muestra | 17,84 % |
| % Broca | Broca ÷ almendra total | 0,63 % |
| % Exp | 70 ÷ factor | 76,08 % |
| % Pasilla | (Pasilla 1 + pasilla 2 + broca) ÷ muestra | 6,08 % |
| Puntaje de catación | Promedio de las diez notas × 10, menos 2 por defecto | 84,5 sin defectos |
| Ajuste por factor, línea Verde | (Factor base − factor del lote), sin decimales, × $5.000 por carga | Liquidaciones 428 y 430 |
| Ajuste por factor, otras líneas | 1 % del precio base por cada punto de diferencia | Liquidaciones 422 y 423, de línea Corriente |
| Precio de la línea Pasilla | Precio × rendimiento × 10 | *(código)* |
| Precio por kilo | Precio de la carga ÷ 125 | $1.466.250 da $11.730 |
| Total liquidado | Peso neto × precio por kilo − descuentos + cargos − retención | 2.894 × $11.730 − $8.000.000 = $25.946.620 |
| Promedio del factor en una venta | Suma de (kilos × factor) ÷ suma de kilos | *(código)* |
| Precio de compra ponderado | Suma de (kilos × precio) ÷ suma de kilos; por carga, × 125 | Los 4 lotes de la venta AS140 |

Un factor más bajo es mejor: se necesita menos café para sacar 70 kg de excelso. Por eso el ajuste **sube** el precio cuando el lote está por debajo del factor base y lo **baja** cuando está por encima. El factor base se configura; hoy la cuenta tiene 88 y las liquidaciones revisadas cuadran con 87.

---

## 4. Vista por vista

Los oficios que se nombran (bodeguero, analista, catador, cajero) son una lectura de cada pantalla. La cuenta demo entra como administrador y ve todo.

### 4.1 Liquidación · `/welcomeHome`

- **Para qué sirve y quién la usa.** Lista los ingresos y permite pagarlos. Es la primera pantalla al entrar. La usan el cajero y el administrador.
- **Pasos.**
  1. Abrir la caja del día.
  2. Buscar el ingreso y pulsar «Aplicar filtros».
  3. Ver si ya tiene análisis y laboratorio.
  4. Pulsar el botón `$` y revisar precio, ajuste por factor, cargos y descuentos.
  5. Elegir la forma de pago, guardar e imprimir en tiquete, carta o PDF.
  6. Cerrar la caja.
- **Límite de la revisión.** El formulario de pago exige una caja abierta: «Inicia una caja antes de continuar la liquidación». Los pasos 4 a 6 se documentaron desde el código y desde una liquidación ya hecha.
- **Campos y términos.** Filtros: Proveedor, Guía, Liquidado, Estado ingreso y Bodega. Columnas: Acciones, Opciones, No. guía, Fecha, Estado, Caficultor, Número factura, Peso neto, Total liquidado, Análisis, Laboratorio, Teléfono, Línea, Bodega y RBM.
- **Estados.** Del ingreso: Facturado, Ingresado, Carga masiva, Entrega anuncio, Verde - seco y Traslado. De la DIAN: Pendiente por emitir, Rechazado DIAN, Autorizado DIAN y Procesado antes.
- **De un vistazo.** Cuatro tarjetas: Iniciar caja, Ingresos del día, Peso del día y Total liquidado. El menú «Opciones» de cada fila reúne todo lo del lote: liquidación, ingreso, análisis con su factor y laboratorio.
- **Problema que resuelve.** «No sé qué café falta por pagar ni cuánto dinero ha salido hoy».
- **Para la landing.** Una fila que pasa de «Ingresado» a «Facturado» mientras se encienden sus dos vistos, análisis y laboratorio. En **Características**, tarjeta Liquidación.

### 4.2 Detalle de una liquidación · `/billing/930`

- **Para qué sirve y quién la usa.** Explica cómo se llegó al valor pagado. La usan caja y administración, y sirve para responderle al caficultor.
- **Pasos.** Abrir desde el botón `$` de la tabla, desplegar «Ver detalle completo» en análisis y en catación, revisar el resumen e imprimir. También ofrece «Anular liquidación», que no se usó.
- **Campos y términos.** Caficultor, cupo disponible, línea base, fermentación, tulas y costales, peso bruto y neto, factor, las diez notas de taza, precio base por carga, sobre precio, precio por kilogramo, peso neto liquidable, formas de pago y total.
- **De un vistazo.** El «Resumen de liquidación» se lee como un recibo:

  | Concepto | Valor |
  |---|---|
  | Subtotal: 2.894 kg × $11.730 | $33.946.620 |
  | Descuento por calidad | − $8.000.000 |
  | **Total liquidado** | **$25.946.620** |
  | Pago en efectivo | $17.946.620 |
  | Saldo a favor | $8.000.000 |

- **Problema que resuelve.** «El caficultor pregunta por qué le pagaron eso y nadie sabe explicarlo».
- **Para la landing.** El recibo que se escribe línea por línea hasta el total. En **Características**, tarjeta Liquidación, y como último paso junto al **Video**.

### 4.3 Ingreso de bodegas · `/Administrar/Bodegas/ingreso-bodegas`

- **Para qué sirve y quién la usa.** Registra el café que llega. La usa el bodeguero.
- **Pasos.**
  1. Buscar al caficultor por nombre, alias o cédula, o registrarlo ahí mismo.
  2. Elegir el tipo de ingreso: Compra o Anuncio.
  3. Elegir línea y variedad.
  4. Escribir tulas y costales, y escoger el destare de cada uno.
  5. Escribir horas de fermentación, tipo (Lote o Muestra) y peso bruto.
  6. «Guardar ingreso». Sale el número de guía, el tiquete y un botón para liquidar *(código)*.
- **Campos y términos.** Líneas: Corriente, Verde, Pasilla, Mojado, RFA, PRACTICES, UTZ, Orgánico y otras que crea cada empresa. El destare va de «Exento» a 5 Kg por unidad, con valores como 300 y 600 gramos. Hay un campo «RBM» que la pantalla no explica.
- **Cálculos y avisos.** Destare de tulas, destare de costales y peso neto cambian mientras se escribe. Si el lote supera el cupo del caficultor, avisa: «Pasaste el límite del cupo».
- **De un vistazo.** Tres tarjetas al pie del formulario; la del peso neto va en verde.
- **Problema que resuelve.** «El empaque se descuenta a ojo y el peso no cuadra».
- **Para la landing.** Las tulas que se apilan y el contador que baja de 1.262 a 1.250 kg. Primer paso junto al **Video** y **Características**, tarjeta Inventarios.

### 4.4 Análisis · `/analysis/create`

- **Para qué sirve y quién la usa.** Mide el rendimiento físico del café con una muestra. La usa el analista de calidad.
- **Pasos.** Buscar la guía, confirmar los datos del lote, escribir los gramos de la muestra, marcar observaciones con sus gramos y guardar.
- **Campos y términos.** Peso muestra (250 g, o 300 g si el lote pasa de 999 kg netos), Humedad, Broca, Almendra total, Almendra sana, Pasilla 1er grupo, Pasilla 2do grupo y Observaciones. Almendra total y almendra sana son obligatorias.
- **Cálculos y estados.** El factor y los cuatro porcentajes salen al instante, bajo el rótulo «Cálculo automático». Si el ingreso ya está liquidado, el análisis se bloquea.
- **De un vistazo.** Una tarjeta café con el «Factor de rendimiento (RV)» y su explicación: «Kilos de café pergamino seco necesarios para obtener 70 kg de excelso». Debajo, cuatro barras: merma, broca, exportación y pasilla.
- **Problema que resuelve.** «Cada persona calcula el factor a su manera y a cada una le da distinto».
- **Para la landing.** Un medidor del factor que se mueve cuando el visitante cambia la almendra sana. Segundo paso junto al **Video** y **Características**, tarjeta Trazabilidad.

### 4.5 Laboratorio · `/laboratory/create`

- **Para qué sirve y quién la usa.** Registra la prueba de taza. La usa el catador.
- **Pasos.** Buscar la guía, escribir cuántos catadores participan, poner las diez notas, marcar defectos y guardar. «Incluir imagen radar» agrega la gráfica al registro.
- **Campos y términos.** Cuerpo, Uniformidad, Sabor residual, Taza limpia, General, Dulzor, Fragancia/Aroma, Balance, Sabor y Acidez, todos de 6 a 10. Defectos: Fenol, Moho, Químico, Tierra, Fermento, Stinker, Vinagre, Metal y Reposo.
- **Cálculos.** «Calificación promedio» en porcentaje y «Puntaje de catación», que descuenta 2 puntos por defecto. El radar se redibuja con cada nota.
- **De un vistazo.** El radar de diez puntas y tres tarjetas: calificación, puntaje y rango.
- **Problema que resuelve.** «La calidad de la taza se queda en un papel y no llega a la venta».
- **Para la landing.** El radar de diez puntas que se abre al aparecer en pantalla. Es la imagen más reconocible del sistema. Tercer paso junto al **Video** y **Características**.

### 4.6 Inicio · `/inicio`

- **Para qué sirve y quién la usa.** Es el tablero del día. Lo usa quien administra. «Reporte diario» lleva a esta misma vista.
- **Pasos.** Elegir fecha y bodega, pulsar «Consultar», leer el día y exportar a Excel.
- **De un vistazo.** Es la vista con más gráficas:
  - Cuatro tarjetas: Liquidados del día, N.° ingresos del día, Peso del día y Total liquidado en el día.
  - Líneas por hora: «Ingresos por línea durante el día».
  - «Compras liquidadas» y «Precio por líneas liquidadas».
  - Gráfica polar «Cantidad por línea en bodega», con la tabla «Inventario por línea».
  - Tulas y costales, y una tabla general.
- **Datos de muestra.** El 17 de diciembre de 2026: 2 liquidados, 4 ingresos, 31.092 kg y $4.297.599. El inventario suma 261.024 kg.
- **Problema que resuelve.** «Para saber cómo va el día tengo que llamar a la bodega».
- **Para la landing.** Un día que se llena hora por hora mientras suben las cuatro cifras. En **Futuro** y en **Comercializadora inteligente**, panel Analítica & Datos.

### 4.7 Historial ingresos · `/Historial/ingresos`

- **Para qué sirve y quién la usa.** Muestra en qué paso va cada lote. La usan bodega, calidad y administración.
- **Pasos.** Filtrar por fechas, caficultor, guía, liquidación o bodega. Desde la misma fila se crea el análisis o el laboratorio que falte, se imprime y se pasa al Kardex o a Liquidaciones.
- **Campos y estados.** Destare, Proveedor, Código, Tulas / Costales, Peso neto, Peso bruto, Análisis (el factor o «Crear»), Laboratorio (imprimir o «Crear»), Liquidación (su número o «Pendiente»), Estado («En bodega»), Fecha hora, Bodega y Usuario.
- **De un vistazo.** Un color por paso. Lo que falta se ve sin leer: un «Crear» o un «Pendiente».
- **Problema que resuelve.** «No sabemos qué lotes están sin analizar o sin pagar».
- **Para la landing.** Una lista de lotes con sus pasos completos y pendientes. En **Comercializadora inteligente**, panel Organización.

### 4.8 Kardex Ingresos · `/kardex/ingresos`

- **Para qué sirve y quién la usa.** Guarda cada movimiento de cada lote. La usa administración para revisar qué pasó.
- **Pasos.** Buscar por número de ingreso, liquidación, verde o trilla; filtrar por caficultor, fechas, línea o etiqueta; leer y descargar en Excel.
- **Campos y términos.** Ingreso, Fecha, Relacionado, Caficultor, Línea, Can. ant., Etiqueta, Can. después, Descripción, Bodega y Usuario. Etiquetas vistas: «Ingreso - creado», «Análisis - creado», «Laboratorio - creado», «Liquidación - creada», «Verde - creado», «Venta - creado» y «Despacho - creado». Cada una dice si el inventario aumenta, disminuye o queda igual.
- **De un vistazo.** La cantidad antes y después de cada movimiento, con hora y responsable.
- **Problema que resuelve.** «Falta café y no hay cómo saber en qué momento salió».
- **Para la landing.** La línea de tiempo de un lote, con sus seis registros y el inventario que sube y baja. Es la prueba más fuerte de la promesa de trazabilidad. En **Características**, tarjeta Trazabilidad, y en **Comercializadora inteligente**, panel Trazabilidad.

### 4.9 Tulas y costales · `/records`

- **Para qué sirve y quién la usa.** Controla el empaque prestado. La usa el bodeguero.
- **Pasos.** Buscar al caficultor, ver cuánto debe y registrar la devolución. La devolución no se probó.
- **Campos y términos.** Dos pestañas: «Devolución de Tulas y Costales» e «Inventario de Tulas y Costales». Columnas: Caficultor, Teléfono, Dirección, Bodega, Tulas pendientes y Costales pendientes.
- **De un vistazo.** Dos números por caficultor: cuántas tulas y cuántos costales faltan.
- **Problema que resuelve.** «Prestamos tulas y nadie sabe quién las debe».
- **Para la landing.** Un contador de tulas prestadas y devueltas. En **Comercializadora inteligente**, panel Inventarios, y como detalle de su fila en **Precios**.

### 4.10 Historial de ventas · `/ver/historial/ventas`

- **Para qué sirve y quién la usa.** Reúne las ventas y abre el detalle de cada una. La usan ventas y administración.
- **Pasos.** Filtrar por cliente, factura, tipo de factura, ventas activas o anuladas y fechas; abrir la venta, asignar precios, facturar y despachar.
- **Campos y estados.** Lote de envío (por ejemplo, AS141), Estado, Cant kilos netos, Fecha hora, Cliente, Bodega y Usuario. Estados: «Sin despachar» y «Completo».
- **Detalle de la venta.** Precio de compra ponderado por kilo y por carga, total de kilos, precio masivo por línea, lotes con su guía, formas de pago, saldo a favor, cruce con un anuncio, factura electrónica y nota crédito.
- **Registrar venta.** Los lotes se buscan por rango de taza y de factor. Al elegirlos cambian los kilos y el «Promedio del factor».
- **De un vistazo.** Cuatro tarjetas en el detalle: compra ponderada por kilo, por carga, número de venta y kilos.
- **Problema que resuelve.** «Vendo sin saber a cuánto me salió ese café».
- **Para la landing.** Lotes que entran a una mezcla mientras se ajustan el factor y el precio ponderado. En **Características**, tarjeta Ventas.

### 4.11 Envío de despachos · `/pedidos`

- **Para qué sirve y quién la usa.** Controla lo vendido que falta por enviar. La usan despachos y ventas.
- **Pasos.** Elegir la pestaña, filtrar por cliente, lote, tipo de factura o fechas, abrir el pedido y registrar la salida con los datos del conductor. El registro no se probó.
- **Campos y estados.** Pestañas: Despacho de ventas, de verde y de trilla. Columnas: Estado, Cliente, Venta / Lote, Cant de pedido, Cant despachado, Cant faltante y Fecha y hora. Estados: «Pendiente» y «Completa».
- **De un vistazo.** Pedido, despachado y faltante, lado a lado. En la venta AS138: 5.556, 5.306 y 250 kg.
- **Problema que resuelve.** «Mandamos una parte del pedido y perdimos la cuenta de lo que falta».
- **Para la landing.** Una barra que se llena con lo despachado y deja a la vista el faltante. En **Características**, tarjeta Ventas.

### 4.12 Reportes · `/reportes/get-all-reportes/`

- **Para qué sirve y quién la usa.** Reúne los informes. La usan gerencia y contabilidad.
- **Pasos.** Elegir la tarjeta, filtrar y descargar.
- **Contenido.** Más de 20 reportes en 11 grupos:
  - Liquidación: general, precio ponderado, diario, fiscal, cajas, kardex de dinero y anuladas.
  - Ingresos: general, ingresos, destinos y costos de silo y trilla.
  - Caficultor, Taza, Factor, Gastos, Clientes y Ventas.
  - Rentabilidad, Anuncios y Merma de silo.
- **Problema que resuelve.** «Armar un informe me quita la mañana».
- **Para la landing.** Una pregunta («¿cuánto gané por kilo?») que se responde con su gráfica. En **Futuro**, y como detalle de «Costo y utilidad» y «Reportes en tiempo real» en **Precios**.

### 4.13 Otros módulos

| Módulo | Qué hace |
|---|---|
| Silo | Pasa café verde a seco y registra merma, costos y patios |
| Trilla | Recibe café seco y lo reingresa como excelso, ripio, mallas y otras líneas |
| Anuncios Café | Compromisos del caficultor: total, abonado, pendiente y precio base por carga |
| Anuncios ventas | Lo mismo con clientes. Estados: Pendiente, Completo y Anulado |
| Precios | Precio por línea, cargos aplicados e historial. El código también consulta precios de mercado: FNC, Coocafisa y dólar |
| Traslados de Café | Mueve café entre bodegas, con filtros por taza y factor |
| Caficultores | Cupo, certificados, anticipos, saldos y predios con área, altitud y coordenadas. Permite carga masiva desde Excel |
| Gastos | Gastos por bodega, banco o caja |

---

## 5. Reemplazo de «Así se ve por dentro»

**Hecho.** Esa sección del diseño 6 enseñaba cuatro capturas literales del sistema. No era la intención: las capturas se entregaron como referencia para diseñar. Ahora la reemplaza **«Del pago al despacho»**, con tres piezas dibujadas que se pueden usar. Empieza donde termina «Un lote, de la báscula al pago» y sigue el mismo lote, el 248.

1. **La mezcla.** Una balanza. Cada costal se para en su factor y pesa según sus kilos; el punto donde se equilibra es el factor promedio. Al agregar o quitar lotes cambian el promedio, el precio de compra ponderado y los kilos (4.10).
2. **El despacho.** Un camión que se carga con un control. Los costales que faltan quedan en silueta y el estado pasa de «Pendiente» a «Completo» (4.11).
3. **La historia del lote.** El costal avanza por sus seis registros, con la hora, el responsable y el inventario antes y después (4.8).

Las tres son una sola cuenta: los kilos de la mezcla son el pedido que se despacha. Los costales del camión son de 250 kg solo para que el dibujo se lea; la página lo dice.

| Archivo | Qué tiene |
|---|---|
| `src/data/content.js`, bloque `vitrina.sale` | Textos y datos de ejemplo. Los promedios y los totales se calculan solos |
| `src/designs/d6/parts/Sale.jsx` | Las tres piezas y su demostración inicial |
| `src/designs/d6/parts/drawings.jsx` | Costal, granos y camión, dibujados en SVG |
| `src/designs/d6/styles.css` y `motion.js` | Estilos, transiciones y la llegada del camión |

---

## 6. Diferencias entre la landing y el sistema

**Los textos se corrigieron el 24 de diciembre de 2026 en los seis diseños.** Casi todos viven en `src/data/content.js`. Esta tabla guarda qué decía la landing, qué hace el sistema y cómo quedó.

### Falta por decidir

| N.° | La landing dice | El sistema | Qué falta |
|---|---|---|---|
| 6 | Soporte en el +57 312 347 6030 | Dentro del sistema aparece el +1 (475) 268-9360 | Confirmar cuál es el vigente. No se cambió |
| 7 | Facturación electrónica en Avanzado y Premium | La tiene, pero su tabla de planes no la nombra | Confirmar en qué plan va. No se cambió |
| 14 | Café en depósito, en Premium | Está en su tabla de planes, pero no se halló dónde se usa | Confirmar que funciona. Se dejó, porque la tabla la ofrece |
| 15 | Créditos para asociados, en Premium | Igual. Lo más cercano son los anticipos y el saldo a favor | Confirmar que funciona. Se dejó por la misma razón |

### El sistema decía otra cosa

| N.° | La landing decía | El sistema | Ahora |
|---|---|---|---|
| 1 | El plan Avanzado trae 1 inventario y 1 bodega | La tabla de planes de Soporte dice 2 y 2 | 2 inventarios y 2 bodegas |
| 2 | El plan Básico no trae «Reportes control de calidad» | La misma tabla dice que sí | Lo trae. Básico queda en 15 de 27, Avanzado en 20 y Premium en 27 |
| 3 | Convierte cereza a seco | No hay módulo ni fila en sus planes. Solo existe el dato «Kg cereza por árbol» | Se quitó la fila y toda mención de cereza |
| 4 | Cupos por líneas | El cupo es uno solo por caficultor, en kilos | «Cupo en kilos para cada uno» |
| 5 | Ejemplo: factor 92 con base 94 da + $400 por kilo y $20.500.000 | Con su regla de 1 % por punto da + $320 | $16.320 por kilo y $20.400.000. Los cinco lotes de la mezcla siguen la misma regla |
| 23 | Muestra de 250 g para un lote de 1.250 kg | Usa 300 g cuando el lote pasa de 999 kg netos | 300 g y 228,3 g de almendra sana, que dan el mismo factor 92 |
| 24 | Destare de 20 costales: 12 kg | El caso comprobado son 20 tulas de 600 g | «Destare de 20 tulas» |

### La landing prometía de más

| N.° | La landing decía | El sistema | Ahora |
|---|---|---|---|
| 8 | Destare «totalmente automático» | Se escriben la cantidad, el tipo de empaque y el peso bruto; el cálculo sí es automático. No se halló conexión con básculas | «Destare de tulas y costales calculado al instante» |
| 9 | Pruebas de taza «de forma automatizada» | El catador escribe las diez notas. Lo automático es el puntaje, el descuento por defectos y el radar | «El catador pone las notas y el puntaje sale automático» |
| 10 | «Automatiza 100 % los procesos» | Digitaliza el registro y los cálculos. Pesar, muestrear y catar siguen siendo manuales | «Digitaliza los procesos y automatiza sus cálculos» |
| 11 | Trazabilidad «hasta que se vende o exporta» | Llega hasta la venta y el despacho. No hay módulo de exportación; «% Exp» es un indicador de calidad | «Hasta que se vende y se despacha» |
| 12 | La productividad «aumentará en un 300 %» | Ningún dato del sistema lo respalda | «Más de 20 reportes», que sí se comprobó (4.12) |
| 13 | «Bonificaciones por calidad» | También descuenta cuando el factor supera la base | «Bonificaciones o descuentos» |
| 25 | El diseño 5 mostraba un «100 %» gigante junto a la frase del punto 10 | Lo completo es la historia de cada ingreso, en el Kardex | «100 % trazable, del ingreso al despacho» |

### Nombres distintos

| N.° | La landing decía | El sistema dice | Ahora |
|---|---|---|---|
| 16 | Cafeteros | Caficultores o Proveedor | Caficultores |
| 17 | Transformación | Silo y Trilla | Silo y trilla |
| 18 | Pagada | Facturado o Liquidado | Liquidado |
| 19 | Calidad ponderada | Promedio del factor | Factor promedio |
| 20 | Aroma, en una taza de 5 notas | Fragancia/Aroma, en una taza de 10 | Las diez notas del ejemplo real, que suman 84,5 |
| 21 | Existencias por Cereza, Verde, Seco y Trilla | Existencias por línea: Corriente, Verde, Pasilla, Mojado, Excelso… | Verde, Corriente, Excelso y Pasilla |
| 22 | Lote 0248 | Guía o Ingreso N.° 457; en ventas, Lote de envío AS141 | Ingreso N.º 248. «Lote» queda como palabra común |
| 26 | Bonificación por factor | Sobre precio | Sobreprecio por factor |

La fila «Inventario de tulas y costales» se dejó: el sistema la llama «Recepción y devolución de tulas y costales», pero habla de lo mismo.

### Lo que sí se cumple

Ponderado de precio y de factor en ventas, precios por línea ajustados por factor, anuncios a clientes, sellos de calidad, fincas, gastos de patio, caja, anticipos, saldo a favor, costo y utilidad y licencia anual. En un ancho de celular (390 px) se probaron Liquidación y Análisis, y ninguna se desborda.

### Lo que el sistema hace y la landing no cuenta

- Inventario antes y después de cada movimiento, con hora y responsable. *(Ya está en el diseño 6.)*
- Traslados entre bodegas.
- Despachos por partes, con el faltante a la vista. *(Ya está en el diseño 6.)*
- Anuncios con abonos y saldo pendiente.
- Cruce de anticipos y saldo a favor, y pago en dos formas.
- Documento soporte, factura electrónica y nota crédito ante la DIAN.
- Fincas con área, altitud y coordenadas.
- Ganancia por kilo.
- Carga masiva y descarga en Excel.
- Código de verificación opcional al entrar.
- Precios de mercado de FNC, Coocafisa y dólar *(código)*. La cinta «Precios de referencia» de la landing está vacía (líneas 68 a 75) y podría usar esa fuente.

---

## 7. Lenguaje visual del sistema

Sirve para que las piezas nuevas se sientan de la misma familia sin copiar la interfaz.

| Uso | Color |
|---|---|
| Cabecera | `#2E1D11` |
| Marca y café oscuro | `#4A2F1B`, `#3A2416` |
| Elemento activo | `#674834` |
| Menú, tono pergamino | `#ECE4C8`, `#F2EBD8` |
| Texto sobre pergamino | `#5C3D26`, `#8A6C50` |
| Dorados | `#C9A24B`, `#B5935D`, `#FFB600` |
| Botón principal | `#F0940E` |
| Estado «Facturado» | fondo `#DBF8EB`, texto `#00694C` |
| Estado «Ingresado» | fondo `#FDF1D6`, texto `#A15B1A` |
| Peligro | `#B23A2E` |
| Fondo de página | `#F4F5F7` |

La letra es Poppins. Los botones y estados son píldoras, las tarjetas tienen esquinas amplias y sombra suave, y en Historial ingresos cada paso del lote tiene su color: azul para el ingreso, violeta para el análisis, rojo para el laboratorio y verde para la liquidación.

---

## 8. Capturas

Están en `.claude/capturas/`: 19 imágenes WebP de una vista de 1360 × 850 a doble resolución (2720 × 1700). Los nombres, documentos, teléfonos, direcciones y fincas se reemplazaron en la página antes de cada captura.

| Archivo | Qué muestra |
|---|---|
| `01-liquidacion-lista.webp` | Tarjetas del día y tabla de ingresos |
| `01b-liquidacion-opciones-lote.webp` | Menú «Opciones» de un lote |
| `02-ingreso-bodega.webp` * | Formulario de ingreso con el peso neto calculado |
| `03-analisis-factor.webp` * | Factor de rendimiento, porcentajes y observaciones |
| `03b-analisis-datos-lote.webp` * | Datos del lote sobre el formulario de análisis |
| `04-laboratorio-radar.webp` * | Radar de catación |
| `04b-laboratorio-puntaje.webp` * | Notas, puntaje y defectos |
| `05-liquidacion-resumen.webp` | Resumen de liquidación, tipo recibo |
| `05b-liquidacion-lote.webp` | Datos del lote y factor en una liquidación |
| `05c-liquidacion-taza.webp` | Taza completa en una liquidación |
| `06-inicio-dia.webp` | Tablero del 17 de diciembre de 2026 |
| `06b-inicio-inventario.webp` | Inventario por línea |
| `07-historial-ingresos.webp` | Lotes con sus pasos completos y pendientes |
| `08-kardex-lote.webp` | Movimientos del ingreso N.° 457 |
| `09-tulas-costales.webp` | Empaque pendiente por caficultor |
| `10-historial-ventas.webp` | Lista de ventas y su estado |
| `11-venta-detalle.webp` | Compra ponderada y lotes de la venta AS140 |
| `12-despachos.webp` | Pedido, despachado y faltante |
| `13-reportes.webp` | Tarjetas de reportes |

\* Las cifras se escribieron en pantalla para ver los cálculos y no se guardaron. Las demás capturas muestran registros que ya estaban en la cuenta demo.

---

## 9. Alcance y límites de la revisión

- **Peticiones.** Se bloqueó todo lo que no fuera GET. Se permitieron el inicio de sesión y 39 consultas POST que solo leen datos, revisadas una por una.
- **Avisos de error.** Los que aparecieron en Análisis, Anuncios ventas, Gastos, Clientes, anticipos y detalle de venta los causaba ese bloqueo. Desaparecieron al permitir la lectura.
- **Rentabilidad.** Su consulta quedó bloqueada porque no se pudo confirmar que solo leyera. Se describió por su estructura.
- **Sin probar.** El formulario de pago con caja abierta, guardar una venta, registrar una devolución y registrar un despacho.
- **Trilla.** Su historial está vacío en la bodega de la demo.
- **Precios de los planes.** Se comparó qué incluye cada plan, no su valor.
- **Un error del sistema.** En Historial de ventas, un despacho parcial sale como «Completo». La venta AS138 tiene 250 kg por enviar; en Despachos sí aparece «Pendiente». La página compara la cantidad despachada consigo misma en vez de compararla con el pedido.
