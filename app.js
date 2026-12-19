// Prompt de Contexto Total (PCT)
// Actúa como un Ingeniero de Software experto en JavaScript y automatización de negocios.
// Necesito que escribas el código de lógica principal para mi archivo app.js correspondiente
// a mi proyecto: Essenza – Centro de estética (plataforma web de gestión de turnos y reservas
// para servicios de estética y belleza).

// Contexto del negocio:
// - La plataforma solo gestiona reservas; no hay pago online. El cobro se hace en la
//   recepción del local al momento del servicio, y este script simula ese cobro en caja.
// - Los servicios se organizan en 4 categorías: Tratamientos faciales (75 min),
//   Pestañas (90 min), Depilación facial (15 min) y Manicuría (60 min).

// Contexto de Datos de Entrada:
// - Declara las constantes NOMBRE_NEGOCIO = "Essenza" e IVA_PORCENTAJE = 0.21.
// - Declara las constantes de descuento, que son valores fijos del negocio:
//   DESCUENTO_VIP = 0.15, DESCUENTO_NEWSLETTER = 0.10 y CUPON_NEWSLETTER = "NEWSLETTER10".
// - Declara constantes de precios fijos para dos servicios de cada categoría:
//     Tratamientos faciales (75 min):
//       PRECIO_DEEP_CLEAN = 45000
//       PRECIO_GLOW_SKIN = 55000
//     Pestañas (90 min):
//       PRECIO_LASH_LIFTING = 44000
//       PRECIO_VOLUMEN_RUSO = 58000
//     Depilación facial (15 min):
//       PRECIO_PERFILADO_CEJAS = 27000
//       PRECIO_PERFILADO_BOZO = 8500
//     Manicuría (60 min):
//       PRECIO_SEMI_LISAS = 30500
//       PRECIO_CAPPING_GEL = 35500
// - Declara variables mutables con let para simular una reserva en caja:
//   nombreCliente, servicioSeleccionado, cuposDisponibles, agendaAbierta, esEssenzialVIP,
//   codigoCupon, dineroIngresado, precioBaseServicio, duracionMinutos, porcentajeDescuento,
//   montoDescuento, precioConDescuento, montoIVA, precioFinalTotal, vuelto,
//   reservaAutorizada, turnoConfirmado.

// Reglas Lógicas de Negocio (Algoritmo), en este orden:
// 1. Disponibilidad: si cuposDisponibles > 0 y agendaAbierta es true, la reserva queda
//    autorizada y se descuenta un cupo. Si no, se muestra que la reserva fue rechazada y el
//    proceso termina sin cobro.
// 2. Servicio: con if / else if / else verifica cuál de los 8 servicios eligió el cliente y
//    asigna precioBaseServicio y duracionMinutos según su categoría. Si el servicio no existe
//    en el catálogo, muestra un mensaje de error en el bloque else final y no se calcula
//    ningún cobro.
// 3. Descuentos: si esEssenzialVIP es true, aplica DESCUENTO_VIP. Si no lo es pero
//    codigoCupon es igual a CUPON_NEWSLETTER, aplica DESCUENTO_NEWSLETTER. Si no hay ninguno,
//    la tarifa es estándar (0). Los descuentos no se acumulan: el VIP tiene prioridad porque
//    es el mayor.
// 4. Cálculo:
//    montoDescuento = precioBaseServicio * porcentajeDescuento
//    precioConDescuento = precioBaseServicio - montoDescuento
//    montoIVA = precioConDescuento * IVA_PORCENTAJE
//    precioFinalTotal = precioConDescuento + montoIVA
// 5. Cobro en caja: compara dineroIngresado con precioFinalTotal.
//    - Si lo cubre, calcula el vuelto, marca turnoConfirmado = true y muestra en consola un
//      resumen (cliente, servicio, duración, precio base, descuento, IVA 21%, total, dinero
//      ingresado y vuelto), con un aviso de que suma 1 punto Essenzial VIP al asistir.
//    - Si no lo cubre, muestra una alerta en consola indicando cuánto dinero falta.

// Restricciones Técnicas:
// - Devuélveme el código JavaScript puro y estructurado, con variables en camelCase y
//   constantes en MAYÚSCULAS_CON_GUION_BAJO, comentarios explicativos cortos y mensajes
//   de consola en español.
// - Usa solo fundamentos: const, let, operadores aritméticos, lógicos y de comparación,
//   if / else if / else y console.log. Nada de funciones, arrays, objetos, bucles ni
//   métodos avanzados.
// - Usa valores de ejemplo coherentes (por ejemplo: "Maia Velazquez", "Deep Clean",
//   8 cupos, agenda abierta, sin VIP, sin cupón, $60.000 ingresados) para que el script
//   se pueda probar con node app.js.

// ============================================================
// Essenza – Centro de estética
// Simulación de reserva de turno y cobro en caja (recepción)
// La plataforma solo gestiona reservas: el pago se hace en el local.
// ============================================================

// ---------- Constantes del negocio ----------
const NOMBRE_NEGOCIO = "Essenza";
const IVA_PORCENTAJE = 0.21;

// Descuentos (valores fijos, no acumulables)
const DESCUENTO_VIP = 0.15;
const DESCUENTO_NEWSLETTER = 0.10;
const CUPON_NEWSLETTER = "NEWSLETTER10";

// Duraciones por categoría (en minutos)
const DURACION_FACIALES = 75;
const DURACION_PESTANAS = 90;
const DURACION_DEPILACION = 15;
const DURACION_MANICURIA = 60;

// Precios: Tratamientos faciales (75 min)
const PRECIO_DEEP_CLEAN = 45000;
const PRECIO_GLOW_SKIN = 55000;

// Precios: Pestañas (90 min)
const PRECIO_LASH_LIFTING = 44000;
const PRECIO_VOLUMEN_RUSO = 58000;

// Precios: Depilación facial (15 min)
const PRECIO_PERFILADO_CEJAS = 27000;
const PRECIO_PERFILADO_BOZO = 8500;

// Precios: Manicuría (60 min)
const PRECIO_SEMI_LISAS = 30500;
const PRECIO_CAPPING_GEL = 35500;

// ---------- Datos de entrada (simulación en caja) ----------
let nombreCliente = "Maia Velazquez";
let servicioSeleccionado = "Deep Clean";
let cuposDisponibles = 8;
let agendaAbierta = true;
let esEssenzialVIP = false;
let codigoCupon = "";
let dineroIngresado = 60000;

// ---------- Variables de cálculo y estado ----------
let precioBaseServicio = 0;
let duracionMinutos = 0;
let porcentajeDescuento = 0;
let montoDescuento = 0;
let precioConDescuento = 0;
let montoIVA = 0;
let precioFinalTotal = 0;
let vuelto = 0;
let reservaAutorizada = false;
let turnoConfirmado = false;

console.log("==========================================");
console.log("   " + NOMBRE_NEGOCIO + " – Centro de estética");
console.log("   Reserva de turno y cobro en caja");
console.log("==========================================");

// ---------- 1. Disponibilidad ----------
if (cuposDisponibles > 0 && agendaAbierta === true) {
  reservaAutorizada = true;
  cuposDisponibles = cuposDisponibles - 1; // se ocupa un cupo
  console.log("Reserva autorizada. Cupos restantes: " + cuposDisponibles);
} else {
  reservaAutorizada = false;
  console.log("Reserva rechazada: no hay cupos disponibles o la agenda está cerrada.");
  console.log("El proceso termina sin cobro.");
}

// El resto del proceso solo corre si la reserva fue autorizada
if (reservaAutorizada === true) {

  // ---------- 2. Servicio ----------
  if (servicioSeleccionado === "Deep Clean") {
    precioBaseServicio = PRECIO_DEEP_CLEAN;
    duracionMinutos = DURACION_FACIALES;
  } else if (servicioSeleccionado === "Glow Skin") {
    precioBaseServicio = PRECIO_GLOW_SKIN;
    duracionMinutos = DURACION_FACIALES;
  } else if (servicioSeleccionado === "Lash Lifting") {
    precioBaseServicio = PRECIO_LASH_LIFTING;
    duracionMinutos = DURACION_PESTANAS;
  } else if (servicioSeleccionado === "Volumen Ruso") {
    precioBaseServicio = PRECIO_VOLUMEN_RUSO;
    duracionMinutos = DURACION_PESTANAS;
  } else if (servicioSeleccionado === "Perfilado de Cejas") {
    precioBaseServicio = PRECIO_PERFILADO_CEJAS;
    duracionMinutos = DURACION_DEPILACION;
  } else if (servicioSeleccionado === "Perfilado de Bozo") {
    precioBaseServicio = PRECIO_PERFILADO_BOZO;
    duracionMinutos = DURACION_DEPILACION;
  } else if (servicioSeleccionado === "Semi Lisas") {
    precioBaseServicio = PRECIO_SEMI_LISAS;
    duracionMinutos = DURACION_MANICURIA;
  } else if (servicioSeleccionado === "Capping Gel") {
    precioBaseServicio = PRECIO_CAPPING_GEL;
    duracionMinutos = DURACION_MANICURIA;
  } else {
    console.log("Error: el servicio \"" + servicioSeleccionado + "\" no existe en el catálogo.");
    console.log("No se calcula ningún cobro.");
  }

  // Solo se cobra si el servicio es válido (tiene precio asignado)
  if (precioBaseServicio > 0) {

    // ---------- 3. Descuentos (no acumulables, VIP tiene prioridad) ----------
    if (esEssenzialVIP === true) {
      porcentajeDescuento = DESCUENTO_VIP;
      console.log("Descuento aplicado: Essenzial VIP (15%)");
    } else if (codigoCupon === CUPON_NEWSLETTER) {
      porcentajeDescuento = DESCUENTO_NEWSLETTER;
      console.log("Descuento aplicado: cupón " + CUPON_NEWSLETTER + " (10%)");
    } else {
      porcentajeDescuento = 0;
      console.log("Sin descuento: se aplica tarifa estándar.");
    }

    // ---------- 4. Cálculo ----------
    montoDescuento = precioBaseServicio * porcentajeDescuento;
    precioConDescuento = precioBaseServicio - montoDescuento;
    montoIVA = precioConDescuento * IVA_PORCENTAJE;
    precioFinalTotal = precioConDescuento + montoIVA;

    // ---------- 5. Cobro en caja ----------
    if (dineroIngresado >= precioFinalTotal) {
      vuelto = dineroIngresado - precioFinalTotal;
      turnoConfirmado = true;

      console.log("------------------------------------------");
      console.log("           RESUMEN DEL TURNO");
      console.log("------------------------------------------");
      console.log("Cliente:          " + nombreCliente);
      console.log("Servicio:         " + servicioSeleccionado);
      console.log("Duración:         " + duracionMinutos + " min");
      console.log("Precio base:      $" + precioBaseServicio);
      console.log("Descuento:        -$" + montoDescuento);
      console.log("IVA (21%):        $" + montoIVA);
      console.log("Total a pagar:    $" + precioFinalTotal);
      console.log("Dinero ingresado: $" + dineroIngresado);
      console.log("Vuelto:           $" + vuelto);
      console.log("------------------------------------------");
      console.log("Turno confirmado. ¡Gracias por elegir " + NOMBRE_NEGOCIO + "!");
      console.log("Al asistir, sumás 1 punto Essenzial VIP.");
    } else {
      turnoConfirmado = false;
      console.log("ALERTA: el dinero ingresado no alcanza.");
      console.log("Total a pagar: $" + precioFinalTotal + " | Ingresado: $" + dineroIngresado);
      console.log("Faltan: $" + (precioFinalTotal - dineroIngresado));
    }
  }
}

// Parágrafo de Auditoría Técnica Humana
// Primero se chequea la disponibilidad en agenda: si cuposDisponibles es mayor a 0 y la agenda está abierta, se resta 1 cupo porque se va a ocupar y reservaAutorizada pasa a true. Sino la reserva queda en false y se le avisa al cliente que fue rechazada. De esta forma, no se reservan turnos sin lugar o si no hay agenda abierta.
// Si la reserva está autorizada, con if / else if se compara cuál es el servicioSeleccionado para asignarle su precio base y si no encuentra ninguno avisa que el servicio no existe en el catálogo, así solo se cobra un servicio que existe. Después se fija si es Essenzial VIP o si tiene el cupón de newsletter para aplicar el descuento y si no tiene ninguno queda en 0.
// Por último, en el cobro en caja, si el dinero ingresado por el cliente alcanza para el precio final total, se calcula el vuelto y turnoConfirmado queda en true. Sino el turno no se confirma y se muestra cuánto le falta pagar. De esta forma, nunca se confirma un turno que no se pagó completo.