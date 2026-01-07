import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

@Injectable({
  providedIn: 'root'
})
export class CuentaService {
  private apiUrl = 'http://localhost:8080/api/cuentas';


  constructor(private http: HttpClient) { }

  getCuentasByCliente(clienteId: number): Observable<Cuenta[]> {
    return this.http.get<Cuenta[]>(`${this.apiUrl}/cliente/${clienteId}`);
  }

  createCuenta(cuenta: NewCuenta): Observable<Cuenta> {
    return this.http.post<Cuenta>(this.apiUrl, cuenta);
  }
}
