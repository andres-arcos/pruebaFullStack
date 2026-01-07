import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ClienteService, NewCliente } from './cliente.service';
import { Cliente } from '../models/cliente.model';
import { HttpErrorResponse } from '@angular/common/http';

describe('ClienteService - createCliente', () => {

  let service: ClienteService;
  let httpMock: HttpTestingController;

  const mockNewCliente: NewCliente = {
    nombre: 'Juan',
    genero: 'M',
    edad: 30,
    identificacion: '1234567890',
    direccion: 'Av. Siempre Viva',
    telefono: '0999999999',
    estado: true,
    clienteId: 'CLI001',
    contrasena: '123456'
  };

  const mockClienteResponse: Cliente = {
    id: 1,
    ...mockNewCliente
  } as Cliente;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ClienteService]
    });

    service = TestBed.inject(ClienteService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crear un cliente correctamente', () => {
    service.createCliente(mockNewCliente).subscribe(cliente => {
      expect(cliente).toEqual(mockClienteResponse);
    });

    const req = httpMock.expectOne('/api/clientes');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockNewCliente);
    expect(req.request.headers.get('Content-Type')).toBe('application/json');

    req.flush(mockClienteResponse);
  });

  it('debe retornar el mensaje de error del backend si existe', () => {
    const backendError = {
      mensaje: 'Cliente ya existe'
    };

    service.createCliente(mockNewCliente).subscribe({
      next: () => fail('No debería emitir éxito'),
      error: (error: Error) => {
        expect(error.message).toBe('Cliente ya existe');
      }
    });

    const req = httpMock.expectOne('/api/clientes');
    req.flush(backendError, {
      status: 400,
      statusText: 'Bad Request'
    });
  });

  it('debe retornar un error genérico si no hay mensaje en la respuesta', () => {
    service.createCliente(mockNewCliente).subscribe({
      next: () => fail('No debería emitir éxito'),
      error: (error: Error) => {
        expect(error.message).toBe(
          'Error al crear el cliente. Por favor, intente nuevamente.'
        );
      }
    });

    const req = httpMock.expectOne('/api/clientes');
    req.flush({}, {
      status: 500,
      statusText: 'Internal Server Error'
    });
  });

});
