import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ejercicio3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ejercicio3.component.html',
  styleUrls: ['./ejercicio3.component.scss']
})
export class Ejercicio3Component {
  frases: string[] = [
    "Hola",
    "mundo",
    "XD",
    "777777777777777777",
    "hacer las cosas"
  ];

  indiceActual: number = 0;

  cambiarFrase() {
    this.indiceActual = (this.indiceActual + 1) % this.frases.length;
  }
}
