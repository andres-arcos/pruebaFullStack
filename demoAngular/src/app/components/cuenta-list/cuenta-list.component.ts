import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CuentaService, Cuenta, NewCuenta } from '../../services/cuenta.service';

@Component({
  selector: 'app-cuenta-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cuenta-list.component.html',
  styleUrls: ['./cuenta-list.component.css']
})
export class CuentaListComponent {
  clienteId: number | null = null;
  cuentas: Cuenta[] = [];
  isLoading: boolean = false;
  error: string | null = null;
  showCreateForm: boolean = false;
  isSubmitting: boolean = false;
  formError: string | null = null;
  
  newCuenta: NewCuenta = {
    clienteId: 0,
    numeroCuenta: '',
    saldo: 0
  };

  constructor(private cuentaService: CuentaService) {}

  loadCuentas(): void {
    if (!this.clienteId) return;
    
    this.isLoading = true;
    this.error = null;
    
    this.cuentaService.getCuentasByCliente(this.clienteId).subscribe({
      next: (data) => {
        this.cuentas = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar cuentas:', err);
        this.error = 'Error al cargar las cuentas. Por favor, intente nuevamente.';
        this.isLoading = false;
      }
    });
  }

  toggleCreateForm(): void {
    if (!this.clienteId) return;
    
    this.showCreateForm = !this.showCreateForm;
    if (this.showCreateForm) {
      this.newCuenta = {
        clienteId: this.clienteId,
        numeroCuenta: '',
        saldo: 0
      };
    }
    this.formError = null;
  }

  onSubmit(): void {
    if (!this.clienteId) return;
    
    this.isSubmitting = true;
    this.formError = null;

    this.newCuenta.clienteId = this.clienteId;
    
    this.cuentaService.createCuenta(this.newCuenta).subscribe({
      next: (cuenta) => {
        this.cuentas.push(cuenta);
        this.showCreateForm = false;
        this.isSubmitting = false;
      },
      error: (err) => {
        console.error('Error al crear cuenta:', err);
        this.formError = 'Error al crear la cuenta. Por favor, intente nuevamente.';
        this.isSubmitting = false;
      }
    });
  }

  onClienteIdChange(): void {
    this.cuentas = [];
    if (this.clienteId && this.clienteId > 0) {
      this.loadCuentas();
    }
  }
}
