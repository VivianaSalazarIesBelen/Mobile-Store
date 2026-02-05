// Component sirve para crear el componente
// OnInit permite ejecutar código cuando el componente se inicializa
// inject es la forma moderna de inyectar dependencias en Angular 21
import { Component, OnInit, inject } from '@angular/core';

// CommonModule permite usar pipes y directivas como *ngIf
import { CommonModule } from '@angular/common';

// ActivatedRoute permite leer parámetros de la URL
// RouterModule es necesario para usar routerLink en el HTML
import { ActivatedRoute, RouterModule } from '@angular/router';

// Importamos la interfaz Product y el array de productos
import { Product, products } from '../products';

// Servicio del carrito para añadir productos
import { CartService } from '../cart/cart.service';

@Component({
  // Selector del componente
  selector: 'app-product-details',

  // Componente standalone (Angular 21)
  standalone: true,

  // Módulos que necesita este componente
  imports: [CommonModule, RouterModule],

  // HTML asociado al componente
  templateUrl: './product-details.component.html',
})
export class ProductDetailsComponent implements OnInit {

  // ActivatedRoute nos permite acceder a los parámetros de la ruta
  private route = inject(ActivatedRoute);

  // CartService gestiona los productos del carrito
  private cartService = inject(CartService);

  // Producto que se mostrará en pantalla
  // Puede ser undefined si no se encuentra
  product: Product | undefined;

  // Método que se ejecuta al cargar el componente
  ngOnInit() {
    // 1. Obtenemos los parámetros de la URL
    const routeParams = this.route.snapshot.paramMap;

    // 2. Leemos el parámetro "productId" y lo convertimos a número
    const productIdFromRoute = Number(routeParams.get('productId'));

    // 3. Buscamos el producto en el array de productos
    // cuyo id coincida con el id recibido por la URL
    this.product = products.find(p => p.id === productIdFromRoute);
  }

  // Método que se ejecuta al pulsar el botón "Buy"
  addToCart(product: Product) {
    // Añade el producto al carrito usando el servicio
    this.cartService.addToCart(product);

    product.stock = product.stock -1;


    // Muestra un mensaje al usuario
    window.alert('¡Tu producto ha sido añadido al carrito!');


  }



}
