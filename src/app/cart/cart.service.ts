// Importa Injectable para poder usar la clase como servicio
// inject permite inyectar dependencias sin usar constructor
import { Injectable, inject } from '@angular/core';

// HttpClient se usa para hacer peticiones HTTP (leer archivos JSON)
import { HttpClient } from '@angular/common/http';

// Interfaz Product que define la estructura de un producto
import { Product } from '../products';

@Injectable({
  // Indica que el servicio está disponible en toda la aplicación
  // Solo se crea una única instancia (singleton)
  providedIn: 'root'
})
export class CartService {

  // Inyección de HttpClient usando la sintaxis moderna de Angular
  // Se usa para cargar datos desde archivos JSON
  private http = inject(HttpClient);

  // Array donde se almacenan los productos del carrito
  items: Product[] = [];

  // Añade un producto al carrito
  addToCart(product: Product) {
    this.items.push(product);
  }

  // Devuelve la lista de productos del carrito
  getItems() {
    return this.items;
  }

  // Vacía el carrito
  // Devuelve el array vacío para actualizar la vista
  clearCart() {
    this.items = [];
    return this.items;
  }

  // Obtiene los precios de envío desde un archivo JSON
  // Devuelve un Observable con tipo y precio del envío
  getShippingPrices() {
    return this.http.get<{ type: string, price: number }[]>(
      '/assets/shipping.json'
    );
  }

  // Obtiene la lista de proveedores desde un archivo JSON
  // Cada proveedor tiene id, nombre y contacto
  getProviders() {
    return this.http.get<{ id: number, name: string, contact: string }[]>(
      '/assets/providers.json'
    );
  }
}
