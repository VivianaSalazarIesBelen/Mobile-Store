import { Routes } from '@angular/router';
import { ProductListComponent } from '../app/product-list/product-list.component';
import { ProductDetailsComponent } from '../app/product-details/product-details.component';
import { CartComponent } from './cart/cart.component';
import { ShippingComponent } from './shipping/shipping.component';
import {ProviderDetailsComponent} from './provider-details/provider-details.component';

export const routes: Routes = [
  { path: '', component: ProductListComponent },
  { path: 'products/:productId', component: ProductDetailsComponent },
  { path: 'cart', component: CartComponent },
  { path: 'shipping', component: ShippingComponent },
  { path: 'providers/:providerId', component: ProviderDetailsComponent },
];
