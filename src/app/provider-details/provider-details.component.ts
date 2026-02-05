// Importa Component para crear el componente
// OnInit permite ejecutar código cuando el componente se carga
// inject es la forma moderna de inyección en Angular 21
import { Component, OnInit, inject } from '@angular/core';

// CommonModule permite usar directivas (@if, @for) y pipes (currency)
import { CommonModule } from '@angular/common';

// ActivatedRoute permite leer parámetros de la URL
// RouterModule es necesario para usar routerLink en el HTML
import { ActivatedRoute, RouterModule } from '@angular/router';

// Interfaz Product y listado de productos
import { Product, products } from '../products';

// Servicio que obtiene los proveedores desde un JSON
import { CartService } from '../cart/cart.service';

@Component({
  // Selector del componente
  selector: 'app-provider-details',

  // Componente standalone
  standalone: true,

  // Módulos necesarios para la vista
  imports: [CommonModule, RouterModule],

  // Plantilla en línea (HTML embebido)
  template: `
    @if (provider) {
      <h3>Provider: {{ provider.name }}</h3>
      <p>Contact: {{ provider.contact }}</p>

      <h4>Products from this provider:</h4>
      <ul>
        @for (prod of providerProducts; track prod.id) {
          <li>
            {{ prod.name }} - {{ prod.price | currency }}
          </li>
        }
      </ul>
    }
    <a routerLink="/">Back to Store</a>
  `
})
export class ProviderDetailsComponent implements OnInit {

  // Permite acceder a los parámetros de la ruta (providerId)
  private route = inject(ActivatedRoute);

  // Servicio que proporciona los datos de proveedores
  private cartService = inject(CartService);

  // Proveedor actual que se mostrará
  provider: any;

  // Lista de productos asociados a este proveedor
  providerProducts: Product[] = [];

  // Método que se ejecuta al iniciar el componente
  ngOnInit() {

    // 1. Obtiene el ID del proveedor desde la URL
    const id = Number(this.route.snapshot.paramMap.get('providerId'));

    // 2. Recupera la lista de proveedores desde el archivo JSON
    this.cartService.getProviders().subscribe(allProviders => {

      // Busca el proveedor cuyo id coincide con el de la URL
      this.provider = allProviders.find(p => p.id === id);

      // 3. Filtra los productos que pertenecen a este proveedor
      // (cumple el punto 4 del ejercicio)
      this.providerProducts = products.filter(p => p.providerId === id);
    });
  }
}
