// Importa Component para poder crear un componente de Angular
import { Component } from '@angular/core';

// CommonModule permite usar directivas y pipes en el HTML
// como @if, @for y el pipe currency
import { CommonModule } from '@angular/common';

// RouterModule es necesario para poder usar [routerLink] en la plantilla
import { RouterModule } from '@angular/router';

// Importamos los datos de los productos (simulación de backend)
import { products } from '../products';

// Importamos el componente hijo que muestra el botón "Notify Me"
import { ProductAlertsComponent } from '../product-alert/product-alert.component';
import {filter} from 'rxjs';

@Component({
  // Selector que se utiliza en el HTML (por ejemplo <app-product-list>)
  selector: 'app-product-list',

  // Indicamos que es un componente standalone (Angular 21)
  standalone: true,

  // Módulos y componentes que este componente necesita
  imports: [
    CommonModule,
    RouterModule,
    ProductAlertsComponent
  ],

  // Archivo HTML asociado a este componente
  templateUrl: './product-list.component.html',
})

export class ProductListComponent {

  // Array de productos que se mostrará en la vista
  // Se hace una copia del array original para evitar modificarlo directamente
  products = [...products];

  // Método que se ejecuta al pulsar el botón "Share"
  // Muestra un mensaje informativo al usuario
  share() {
    window.alert('The product has been shared!');
  }

  // Método que se ejecuta cuando el componente hijo
  // ProductAlertsComponent emite el evento "notify"
  onNotify() {
    window.alert('You will be notified when the product goes on sale');
  }



  // Función trackBy para optimizar el renderizado del listado
  // Angular reutiliza los elementos existentes en vez de recrearlos
  trackById(index: number, product: any) {
    return product.id;
  }
}
