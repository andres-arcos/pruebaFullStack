export interface Cuenta {
  id: number;
  clienteId: number;
  numeroCuenta: string;
  saldo: number;
  estado: boolean;
  fechaCreacion?: string;
}

export interface NewCuenta {
  clienteId: number;
  numeroCuenta: string;
  saldo: number;
}
