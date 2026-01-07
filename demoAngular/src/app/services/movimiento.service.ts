import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfaces moved from model to service for better organization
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

@Injectable({
  providedIn: 'root'
})
export class MovimientoService {
  private apiUrl = 'http://localhost:8080/api/movimientos';


  constructor(private http: HttpClient) {}

  createMovimiento(movimiento: NewMovimiento): Observable<Movimiento> {
    return this.http.post<Movimiento>(this.apiUrl, movimiento);
  }

  getMovimientosReporte(
    clienteId: number,
    fechaInicio: string = this.getDefaultStartDate(),
    fechaFin: string = this.getDefaultEndDate()
  ): Observable<MovimientoReporte> {
    let params = new HttpParams()
      .set('clienteId', clienteId.toString())
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);
    
    return this.http.get<MovimientoReporte>(`${this.apiUrl}/reporte`, { params });
  }

  private getDefaultStartDate(): string {
    const date = new Date();
    date.setMonth(date.getMonth() - 1); // Last month
    return date.toISOString().split('T')[0];
  }

  private getDefaultEndDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
