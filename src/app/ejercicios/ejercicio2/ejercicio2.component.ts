import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ejercicio2',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ejercicio2.component.html',
  styleUrls: ['./ejercicio2.component.scss']
})
export class Ejercicio2Component {
  numero1: number = 0;
  numero2: number = 0;
  resultado: number | string | null = null;

  operar(operacion: string) {
    switch (operacion) {
      case 'suma':
        this.resultado = this.numero1 + this.numero2;
        break;
      case 'resta':
        this.resultado = this.numero1 - this.numero2;
        break;
      case 'multiplicacion':
        this.resultado = this.numero1 * this.numero2;
        break;
      case 'division':
        this.resultado = this.numero2 !== 0 ? this.numero1 / this.numero2 : 'Error: División por 0';
        break;
    }
  }
}
