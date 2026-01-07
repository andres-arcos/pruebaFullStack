package com.desa.demo.service.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record ReporteMovimientosDto(
        Long clienteId,
        String clienteNombre,
        LocalDate fechaInicio,
        LocalDate fechaFin,
        List<CuentaMovimientosDto> cuentas
) {
    public record CuentaMovimientosDto(
            String numeroCuenta,
            BigDecimal saldoInicial,
            boolean estado,
            List<MovimientoDto> movimientos
    ) {}
}
