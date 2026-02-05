// Importa el decorador Component y la función inject de Angular
// inject se usa para inyectar dependencias sin constructor
import { Component, inject } from '@angular/core';

// CommonModule permite usar directivas como *ngIf, *ngFor, pipes, etc.
import { CommonModule } from '@angular/common';

// FormBuilder y ReactiveFormsModule se usan para formularios reactivos
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

// Servicio del carrito, donde se guardan los productos añadidos
import { CartService } from '../cart/cart.service';

// RouterLink permite usar la directiva routerLink en el HTML
import { RouterLink } from '@angular/router';

@Component({
  // Selector que se usa en el HTML para mostrar este componente
  selector: 'app-cart',

  // Indica que es un componente standalone (no necesita módulo)
  standalone: true,

  // Módulos y directivas que este componente necesita
  imports: [CommonModule, ReactiveFormsModule, RouterLink],

  // Archivo HTML asociado al componente
  templateUrl: './cart.component.html'
})
export class CartComponent {

  // Inyección del servicio CartService
  // Se usa para obtener y limpiar los productos del carrito
  private cartService = inject(CartService);

  // Inyección del FormBuilder
  // Se usa para crear el formulario de checkout
  private formBuilder = inject(FormBuilder);

  // Lista de productos del carrito
  // Se obtiene llamando al método getItems() del servicio
  items = this.cartService.getItems();

  // Formulario reactivo para el checkout
  // Tiene dos campos: name y address
  checkoutForm = this.formBuilder.group({
    name: '',
    address: ''
  });

  // Método que se ejecuta cuando se envía el formulario
  onSubmit(): void {

    // Vacía el carrito usando el servicio
    // y actualiza la lista de items
    this.items = this.cartService.clearCart();

    // Muestra por consola los datos del formulario
    console.warn('Your order has been submitted', this.checkoutForm.value);

    // Resetea el formulario después de enviarlo
    this.checkoutForm.reset();
  }

  // Función trackBy para *ngFor
  // Mejora el rendimiento indicando a Angular
  // cómo identificar cada elemento de la lista
  trackByName(index: number, item: any) {
    return item.name;
  }

}
