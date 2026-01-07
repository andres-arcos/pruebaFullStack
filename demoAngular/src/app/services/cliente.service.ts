import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { Cliente } from '../models/cliente.model';

export interface NewCliente {
  nombre: string;
  genero: string;
  edad: number;
  identificacion: string;
  direccion: string;
  telefono: string;
  estado: boolean;
  clienteId: string;
  contrasena: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private apiUrl = 'http://localhost:8080/api/clientes';


  constructor(private http: HttpClient) { }

  getClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.apiUrl}/lista`);
  }

  createCliente(cliente: NewCliente): Observable<Cliente> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };

    return this.http.post<Cliente>(this.apiUrl, cliente, httpOptions).pipe(
      catchError((error: HttpErrorResponse) => {
        // If we have an error response with a message, use it
        if (error.error && error.error.mensaje) {
          return throwError(() => new Error(error.error.mensaje));
        }
        // Otherwise return a generic error
        return throwError(() => new Error('Error al crear el cliente. Por favor, intente nuevamente.'));
      })
    );
  }

  updateCliente(id: number, cliente: Partial<Cliente>) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };

    // Asegurarse de que el id esté incluido en el cuerpo de la solicitud
    const clienteToUpdate = { ...cliente, id };
    
    console.log('Sending update request:', {
      url: this.apiUrl,
      method: 'PUT',
      body: clienteToUpdate
    });

    return this.http.put<Cliente>(this.apiUrl, clienteToUpdate, httpOptions).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.error && error.error.mensaje) {
          return throwError(() => new Error(error.error.mensaje));
        }
        return throwError(() => new Error('Error al actualizar el cliente. Por favor, intente nuevamente.'));
      })
    );
  }

  deleteCliente(identificacion: string): Observable<void> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      }),
      body: { identificacion }  // Enviar la identificación en el cuerpo de la solicitud
    };
    
    console.log('Sending delete request with body:', httpOptions.body);
    
    return this.http.delete<void>(this.apiUrl, httpOptions).pipe(
      tap(() => console.log('Delete request successful')),
      catchError((error: HttpErrorResponse) => {
        console.error('Error deleting cliente:', error);
        if (error.error && error.error.mensaje) {
          return throwError(() => new Error(error.error.mensaje));
        }
        return throwError(() => new Error('Error al eliminar el cliente. Por favor, intente nuevamente.'));
      })
    );
  }
}
