// =========================================================================
// Emprendimiento: Essenza – Centro de estética
// =========================================================================

// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICA
const NOMBRE_NEGOCIO = "Essenza";
const IVA_PORCENTAJE = 0.21;

// Datos de la solicitud de reserva actual
let nombreCliente = "Maia Velazquez";
let servicioSeleccionado = "Tratamiento facial";

let cuposDisponibles = 8;
let agendaAbierta = true;

let esEssenzialVIP = false;
let codigoCupon = "";
let precioBaseServicio = 45000;
let porcentajeDescuento = 0;
let precioConDescuento = 0;
let montoDescuento = 0;
let montoIVA = 0;
let precioFinalTotal = 0;

console.log(`====================================================`);
console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
console.log(`Procesando solicitud de reserva para: ${nombreCliente}`);
console.log(`====================================================`);

// 2. REGLAS DE NEGOCIO

// REGLA 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA
// SI los cupos disponibles en el día son mayores a cero Y la agenda del negocio no está bloqueada, ENTONCES la reserva se autoriza y se descuenta un cupo. SINO, la reserva se rechaza por falta de disponibilidad.
let reservaAutorizada = false;

if(cuposDisponibles > 0 && agendaAbierta === true) {
    reservaAutorizada = true;
    cuposDisponibles--;
    console.log(`[ÉXITO] Se puede realizar la reserva. Cupos restantes para el día: ${cuposDisponibles}`);
} else {
    console.log("[RECHAZADO] No es posible reservar. Cupos agotados o agenda cerrada.");
}

// REGLA 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL
// SI el cliente es EssenzialVIP, ENTONCES se aplica un descuento del 15% sobre el precio base, SINO SI el código de cupón ingresado es igual a "BIENVENIDA10", ENTONCES se aplica un descuento del 10% sobre el precio base, SINO el precio se mantiene sin descuento.
if (reservaAutorizada === true) {
    if(esEssenzialVIP === true){
    porcentajeDescuento = 0.15;
    montoDescuento = precioBaseServicio * porcentajeDescuento;
    precioConDescuento = precioBaseServicio - montoDescuento;
    montoIVA = precioConDescuento * IVA_PORCENTAJE;
    precioFinalTotal = precioConDescuento + montoIVA;
    console.log("[BENEFICIO] Se aplicó un 15% de descuento por catagoría VIP.");
    } else {
        if(codigoCupon === "BIENVENIDA10"){
        porcentajeDescuento = 0.10;
        montoDescuento = precioBaseServicio * porcentajeDescuento;
        precioConDescuento = precioBaseServicio - montoDescuento;
        montoIVA = precioConDescuento * IVA_PORCENTAJE;
        precioFinalTotal = precioConDescuento + montoIVA;
        console.log("[BENEFICIO] Se aplicó un 10% de descuento por cupón válido.");
        } else {
            console.log("[TARIFA ESTÁNDAR] No se registran descuentos aplicables.");
            montoIVA = precioBaseServicio * IVA_PORCENTAJE;
            precioFinalTotal = precioBaseServicio + montoIVA;
        }
    }

    console.log("----------------------------------------------------");
    console.log(`RESUMEN DE FACTURACIÓN DE TURNO:`);
    console.log(`- Cliente: ${nombreCliente}`);
    console.log(`- Servicio: ${servicioSeleccionado}`);
    console.log(`- Precio Base: $${precioBaseServicio}`);
    console.log(`- Descuento Aplicado: -$${montoDescuento}`);
    console.log(`- IVA (21%): +$${montoIVA}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
    console.log("----------------------------------------------------");

} else {
    console.log("Proceso finalizado sin emisión de cobro.");
}