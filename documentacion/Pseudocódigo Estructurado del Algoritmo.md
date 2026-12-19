# Pseudocódigo Estructurado del Algoritmo

**Proyecto:** Essenza – Centro de estética

```
Algoritmo GestionReservaTurno
    Definir NOMBRE_NEGOCIO, nombreCliente, servicioSeleccionado, codigoCupon Como Texto
    Definir IVA_PORCENTAJE, precioBaseServicio, porcentajeDescuento, montoDescuento, precioConDescuento, montoIVA, precioFinalTotal, cuposDisponibles Como Real
    Definir agendaAbierta, esEssenzialVIP, reservaAutorizada Como Logico

    // 1. CONFIGURACIÓN INICIAL
    NOMBRE_NEGOCIO <- "Essenza"
    IVA_PORCENTAJE <- 0.21

    nombreCliente <- "Maia Velazquez"
    servicioSeleccionado <- "Deep Clean"

    cuposDisponibles <- 8
    agendaAbierta <- Verdadero

    esEssenzialVIP <- Falso
    codigoCupon <- ""

    precioBaseServicio <- 45000
    porcentajeDescuento <- 0
    precioConDescuento <- 0
    montoDescuento <- 0
    montoIVA <- 0
    precioFinalTotal <- 0

    Escribir "===================================================="
    Escribir "BIENVENIDO A ", Mayusculas(NOMBRE_NEGOCIO)
    Escribir "Procesando solicitud de reserva para: ", nombreCliente
    Escribir "===================================================="

    // 2. REGLAS DE NEGOCIO

    // REGLA 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA
    reservaAutorizada <- Falso

    Si cuposDisponibles > 0 Y agendaAbierta = Verdadero Entonces
        reservaAutorizada <- Verdadero
        cuposDisponibles <- cuposDisponibles - 1
        Escribir "[ÉXITO] Se puede realizar la reserva. Cupos restantes para el día: ", cuposDisponibles
    SiNo
        Escribir "[RECHAZADO] No es posible reservar. Cupos agotados o agenda cerrada."
    FinSi

    // REGLA 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL
    Si reservaAutorizada = Verdadero Entonces

        Si esEssenzialVIP = Verdadero Entonces
            porcentajeDescuento <- 0.15
            Escribir "[BENEFICIO] Se aplicó un 15% de descuento por categoría VIP."
        SiNo
            Si codigoCupon = "NEWSLETTER10" Entonces
                porcentajeDescuento <- 0.10
                Escribir "[BENEFICIO] Se aplicó un 10% de descuento por cupón válido."
            SiNo
                Escribir "[TARIFA ESTÁNDAR] No se registran descuentos aplicables."
            FinSi
        FinSi

        montoDescuento <- precioBaseServicio * porcentajeDescuento
        precioConDescuento <- precioBaseServicio - montoDescuento
        montoIVA <- precioConDescuento * IVA_PORCENTAJE
        precioFinalTotal <- precioConDescuento + montoIVA

        Escribir "----------------------------------------------------"
        Escribir "RESUMEN DE FACTURACIÓN DE TURNO:"
        Escribir "- Cliente: ", nombreCliente
        Escribir "- Servicio: ", servicioSeleccionado
        Escribir "- Precio Base: $", precioBaseServicio
        Escribir "- Descuento Aplicado: -$", montoDescuento
        Escribir "- IVA (21%): +$", montoIVA
        Escribir "- TOTAL FINAL A PAGAR: $", precioFinalTotal
        Escribir "----------------------------------------------------"

    SiNo
        Escribir "Proceso finalizado sin emisión de cobro."
    FinSi
FinAlgoritmo
```
