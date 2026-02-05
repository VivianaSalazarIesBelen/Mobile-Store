// Importa Component para crear el componente
// Input y Output permiten la comunicación entre componentes
// EventEmitter se usa para emitir eventos al componente padre
import { Component, Input, Output, EventEmitter } from '@angular/core';

// CommonModule permite usar directivas como *ngIf en el HTML
import { CommonModule } from '@angular/common';

// Interfaz Product que define la estructura de un producto
import { Product } from '../products';

@Component({
  // Selector que se usa en el HTML del componente padre
  selector: 'app-product-alerts',

  // Indica que es un componente standalone
  standalone: true,

  // Módulos necesarios para este componente
  imports: [CommonModule],

  // Archivo HTML del componente
  templateUrl: './product-alert.component.html',
})
export class ProductAlertsComponent {

  // @Input permite recibir datos desde el componente padre
  // En este caso, recibe un producto
  // Puede ser undefined si todavía no se ha cargado
  @Input() product: Product | undefined;

  // @Output define un evento que el componente padre puede escuchar
  // Se usa para avisar cuando el usuario pulsa el botón "Notify Me"
  @Output() notify = new EventEmitter<void>();

  // Método que se ejecuta al hacer clic en el botón
  // Emite el evento notify hacia el componente padre
  onNotifyClick() {
    this.notify.emit();
  }
}
