// Importa Component para definir un componente de Angular
// OnInit permite ejecutar código cuando el componente se inicializa
// inject es la forma moderna de inyectar dependencias en Angular 21
import { Component, OnInit, inject } from '@angular/core';

// CommonModule permite usar pipes y directivas como *ngFor en el HTML
import { CommonModule } from '@angular/common';

// Importamos el servicio que contiene la lógica del carrito y los precios de envío
import { CartService } from '../cart/cart.service';

// Observable de RxJS para manejar datos asíncronos
import { Observable } from 'rxjs';

@Component({
  // Selector del componente
  selector: 'app-shipping',

  // Componente standalone
  standalone: true,

  // Módulos necesarios para esta vista
  imports: [CommonModule],

  // HTML asociado al componente
  templateUrl: './shipping.component.html'
})
export class ShippingComponent implements OnInit {

  // Inyectamos el servicio CartService
  private cartService = inject(CartService);

  // Observable que contendrá los precios de envío
  // '!' indica que se inicializará más tarde (asíncronamente)
  shippingCosts!: Observable<{ type: string, price: number }[]>;

  // Método que se ejecuta al iniciar el componente
  ngOnInit(): void {
    // Llama al método del servicio que devuelve los precios de envío desde el JSON
    // Esto devuelve un Observable para poder suscribirse en el HTML usando async
    this.shippingCosts = this.cartService.getShippingPrices();
  }
}
