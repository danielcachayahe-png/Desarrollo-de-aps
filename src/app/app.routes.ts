import { Routes } from '@angular/router';
import { Ejercicio1Component } from './ejercicios/ejercicio1/ejercicio1.component';
import { Ejercicio2Component } from './ejercicios/ejercicio2/ejercicio2.component';
import { Ejercicio3Component } from './ejercicios/ejercicio3/ejercicio3.component';
import { MenuComponent } from './menu/menu.component';

export const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { path: 'menu', component: MenuComponent },
  { path: 'ejercicio1', component: Ejercicio1Component },
  { path: 'ejercicio2', component: Ejercicio2Component },
  { path: 'ejercicio3', component: Ejercicio3Component }
];
