import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovimientoService, 
         Movimiento, 
         NewMovimiento, 
         MovimientoReporte, 
         CuentaMovimiento } from '../../services/movimiento.service';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-movimiento-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movimiento-list.component.html',
  styleUrls: ['./movimiento-list.component.css'],
  providers: [MovimientoService]
})
export class MovimientoListComponent {
  clienteId: number | null = null;
  reporte: MovimientoReporte | null = null;
  isLoading: boolean = false;
  error: string | null = null;
  showCreateForm: boolean = false;
  isSubmitting: boolean = false;
  formError: string | null = null;
  
  // Fechas para el filtro
  fechaInicio: string = this.getDefaultStartDate();
  fechaFin: string = this.getDefaultEndDate();
  
  // Estado de generación de PDF
  isGeneratingPdf: boolean = false;
  activePdfAccount: CuentaMovimiento | null = null;
  
  // Nuevo movimiento
  newMovimiento: NewMovimiento = {
    fecha: new Date().toISOString().slice(0, 16), // Formato: YYYY-MM-DDTHH:MM
    tipo: 'DEPOSITO',
    valor: 0,
    saldo: 0,
    numeroCuenta: ''
  };

  constructor(private movimientoService: MovimientoService) {}

  loadMovimientos(): void {
    if (!this.clienteId) return;
    
    this.isLoading = true;
    this.error = null;
    
    this.movimientoService.getMovimientosReporte(
      this.clienteId,
      this.fechaInicio,
      this.fechaFin
    ).subscribe({
      next: (data) => {
        this.reporte = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar movimientos:', err);
        this.error = 'Error al cargar los movimientos. Por favor, intente nuevamente.';
        this.isLoading = false;
      }
    });
  }

  toggleCreateForm(cuentaNumero?: string): void {
    this.showCreateForm = !this.showCreateForm;
    if (this.showCreateForm && cuentaNumero) {
      this.newMovimiento.numeroCuenta = cuentaNumero;
    }
    this.formError = null;
  }

  onSubmit(): void {
    if (!this.clienteId) return;
    
    this.isSubmitting = true;
    this.formError = null;
    
    this.movimientoService.createMovimiento(this.newMovimiento).subscribe({
      next: () => {
        this.showCreateForm = false;
        this.resetForm();
        this.loadMovimientos();
      },
      error: (err) => {
        console.error('Error al crear movimiento:', err);
        this.formError = 'Error al crear el movimiento. Por favor, verifique los datos e intente nuevamente.';
        this.isSubmitting = false;
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }

  private resetForm(): void {
    this.newMovimiento = {
      fecha: new Date().toISOString().slice(0, 16),
      tipo: 'DEPOSITO',
      valor: 0,
      saldo: 0,
      numeroCuenta: this.newMovimiento.numeroCuenta || ''
    };
  }

  private getDefaultStartDate(): string {
    const date = new Date();
    date.setMonth(date.getMonth() - 1); // Last month
    return date.toISOString().split('T')[0];
  }

  private getDefaultEndDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  // Exportar movimientos a PDF
  exportToPdf(cuenta: CuentaMovimiento): void {
    if (!cuenta || !cuenta.movimientos || cuenta.movimientos.length === 0) {
      return;
    }

    this.activePdfAccount = cuenta;
    this.isGeneratingPdf = true;
    
    try {
      const doc = new jsPDF();
      const title = `Movimientos - Cuenta ${cuenta.numeroCuenta}`;
      const fileName = `movimientos_${cuenta.numeroCuenta}_${new Date().toISOString().split('T')[0]}.pdf`;
      
      // Agregar título
      doc.setFontSize(18);
      doc.text(title, 14, 22);
      
      // Información del cliente
      doc.setFontSize(11);
      doc.setTextColor(100);
      doc.text(`Cliente: ${this.reporte?.clienteNombre || 'N/A'}`, 14, 32);
      doc.text(`Cuenta: ${cuenta.numeroCuenta}`, 14, 38);
      doc.text(`Saldo Inicial: ${cuenta.saldoInicial.toFixed(2)}`, 14, 44);
      doc.text(`Período: ${this.fechaInicio} al ${this.fechaFin}`, 14, 50);
      
      // Preparar datos para la tabla
      const tableData = cuenta.movimientos.map(mov => ({
        fecha: new Date(mov.fecha).toLocaleString(),
        tipo: mov.tipo,
        valor: mov.valor.toFixed(2),
        saldo: mov.saldo.toFixed(2)
      }));
      
      // Configurar la tabla
      const headers = [['Fecha', 'Tipo', 'Valor', 'Saldo']];
      const data = tableData.map(item => [
        item.fecha,
        item.tipo,
        `$${item.valor}`,
        `$${item.saldo}`
      ]);
      
      // Agregar la tabla
      autoTable(doc, {
        head: headers,
        body: data,
        startY: 60,
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold'
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        margin: { top: 60 }
      });
      
      // Guardar el PDF
      doc.save(fileName);
    } catch (error) {
      console.error('Error al generar el PDF:', error);
      this.error = 'Error al generar el PDF. Por favor, intente nuevamente.';
    } finally {
      this.isGeneratingPdf = false;
      this.activePdfAccount = null;
    }
  }
}
