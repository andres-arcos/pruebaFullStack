export interface Movimiento {
  id?: number;
  fecha: string;
  tipo: 'DEPOSITO' | 'RETIRO';
  valor: number;
  saldo: number;
  numeroCuenta: string;
  mensaje?: string | null;
}

export interface NewMovimiento {
  fecha: string;
  tipo: 'DEPOSITO' | 'RETIRO';
  valor: number;
  saldo: number;
  numeroCuenta: string;
}

export interface MovimientoReporte {
  clienteId: number;
  clienteNombre: string;
  fechaInicio: string;
  fechaFin: string;
  cuentas: CuentaMovimiento[];
}

export interface CuentaMovimiento {
  numeroCuenta: string;
  saldoInicial: number;
  estado: boolean;
  movimientos: Movimiento[];
}
