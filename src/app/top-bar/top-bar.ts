// Importa Component para definir un componente de Angular
import { Component } from '@angular/core';

// RouterModule permite usar [routerLink] en el HTML
import { RouterModule } from '@angular/router';

@Component({
  // Selector del componente, se usa así: <app-top-bar></app-top-bar>
  selector: 'app-top-bar',

  // Componente standalone (Angular 21)
  standalone: true,

  // Módulos que necesita este componente
  // Aquí solo RouterModule para poder hacer navegación con routerLink
  imports: [RouterModule],

  // HTML del componente
  templateUrl: './top-bar.html',

  // CSS específico del componente
  styleUrls: ['./top-bar.css']
})
export class TopBar {} // Clase vacía porque no tiene lógica por ahora
