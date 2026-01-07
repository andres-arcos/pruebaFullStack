import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClienteService, NewCliente } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cliente-list.component.html',
  styleUrls: ['./cliente-list.component.css']
})

export class ClienteListComponent implements OnInit {
  isCreating = false;
  isEditing = false;
  clientes: Cliente[] = [];
  isLoading = false;
  error: string | null = null;
  successMessage: string | null = null;
  isSubmitting: boolean = false;
  formError: string | null = null;
  clienteForm: FormGroup;

  editingClienteId: number | null = null;

  constructor(private clienteService: ClienteService, private fb: FormBuilder) {
    this.clienteForm = this.fb.group({
      nombre: ['', Validators.required],
      genero: ['M', Validators.required],
      edad: [null, [Validators.required, Validators.min(18)]],
      identificacion: ['', Validators.required],
      direccion: ['', Validators.required],
      telefono: ['', Validators.required],
      estado: [true],
      clienteId: ['', Validators.required],
      contrasena: ['', [Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    this.loadClientes();
  }
  
  // Helper method to display gender in a user-friendly way
  getGeneroDisplay(genero: string): string {
    switch (genero) {
      case 'M': return 'Masculino';
      case 'F': return 'Femenino';
      case 'O': return 'Otro';
      default: return 'No especificado';
    }
  }

  onEdit(cliente: Cliente): void {
    this.isEditing = true;
    this.isCreating = true; // Mostrar el formulario
    this.editingClienteId = cliente.id;

    // Prepopulate the form with client data
    this.clienteForm.patchValue({
      id: cliente.id,
      nombre: cliente.nombre,
      genero: cliente.genero,
      edad: cliente.edad,
      identificacion: cliente.identificacion,
      direccion: cliente.direccion,
      telefono: cliente.telefono,
      estado: cliente.estado,
      clienteId: cliente.clienteId,
      contrasena: cliente.contrasena // Incluir la contraseña actual
    });

    // Scroll to form
    document.querySelector('.cliente-form')?.scrollIntoView({ behavior: 'smooth' });
  }

  onCancelEdit(): void {
    this.isEditing = false;
    this.isCreating = false;
    this.editingClienteId = null;
    this.clienteForm.reset();
    this.successMessage = null;
    this.error = null;
  }

  onSubmit(): void {
    if (this.clienteForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.error = null;
    this.successMessage = null;

    const formValue = this.clienteForm.value;
    
    if (this.isEditing && this.editingClienteId !== null) {
      // Actualizar cliente existente
      const updatedCliente: Partial<Cliente> = {
        id: this.editingClienteId,
        nombre: formValue.nombre,
        genero: formValue.genero,
        edad: formValue.edad,
        identificacion: formValue.identificacion,
        direccion: formValue.direccion,
        telefono: formValue.telefono,
        estado: formValue.estado,
        clienteId: formValue.clienteId,
        contrasena: formValue.contrasena || '' // Siempre incluir la contraseña, incluso si está vacía
      };

      console.log('Initiating update with data:', updatedCliente);
      this.clienteService.updateCliente(this.editingClienteId, updatedCliente).subscribe({
        next: (response) => {
          console.log('Update successful, server response:', response);
          this.successMessage = 'Cliente actualizado correctamente';
          this.loadClientes();
          this.resetForm();
          this.isEditing = false;
          this.editingClienteId = null;
          this.isCreating = false;
        },
        error: (err) => {
          console.error('Error al actualizar el cliente:', {
            error: err,
            status: err.status,
            statusText: err.statusText,
            errorDetails: err.error,
            headers: err.headers
          });
          this.error = `Error al actualizar el cliente: ${err.status} ${err.statusText}. ${err.error?.message || ''}`;
          this.isSubmitting = false;
        }
      });
    } else {
      // Crear nuevo cliente
      const newCliente: NewCliente = {
        nombre: formValue.nombre,
        genero: formValue.genero,
        edad: formValue.edad,
        identificacion: formValue.identificacion,
        direccion: formValue.direccion,
        telefono: formValue.telefono,
        estado: formValue.estado,
        clienteId: formValue.clienteId,
        contrasena: formValue.contrasena
      };

      this.clienteService.createCliente(newCliente).subscribe({
        next: (cliente) => {
          this.successMessage = 'Cliente creado exitosamente';
          this.loadClientes();
          this.resetForm();
          this.isCreating = false;
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Error al crear el cliente:', err);
          this.error = err.message || 'Error al crear el cliente. Por favor, intente nuevamente.';
          this.isSubmitting = false;
        }
      });
    }
  }

  loadClientes(): void {
    console.log('Iniciando carga de clientes...');
    this.isLoading = true;
    this.error = null;

    this.clienteService.getClientes().subscribe({
      next: (data) => {
        this.clientes = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar clientes:', err);
        this.error = 'Error al cargar la lista de clientes. Por favor, intente nuevamente.';
        this.isLoading = false;
      }
    });
  }

  toggleCreateForm(): void {
    this.isCreating = !this.isCreating;
    this.isEditing = false;
    this.editingClienteId = null;
    if (this.isCreating) {
      this.resetForm();
    }
  }

  onDelete(identificacion: string): void {
    if (confirm('¿Está seguro de que desea eliminar este cliente?')) {
      this.isLoading = true;
      this.clienteService.deleteCliente(identificacion).subscribe({
        next: () => {
          this.successMessage = 'Cliente eliminado correctamente';
          this.loadClientes();
        },
        error: (err) => {
          console.error('Error al eliminar el cliente:', err);
          this.error = err.message || 'Error al eliminar el cliente. Por favor, intente nuevamente.';
          this.isLoading = false;
        }
      });
    }
  }

  private resetForm(): void {
    this.clienteForm.reset({
      nombre: '',
      genero: 'M',
      edad: null,
      identificacion: '',
      direccion: '',
      telefono: '',
      estado: true,
      clienteId: '',
      contrasena: ''
    });
    this.formError = null;
    this.error = null;
    this.successMessage = null;
  }
}
