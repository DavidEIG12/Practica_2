import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Productos } from './productos';
@Component({
  selector: 'app-catalogo-hw',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogo-hw.html',
  styleUrls: ['./catalogo-hw.css']
})
export class CatalogoHW {
  productos: Productos[] = [
    new Productos('Calabaza', 10, true, 'assets/calabaza.jpg'),
    new Productos('Fantasma', 15, true, 'assets/fantasma.png'),
    new Productos('Murcielago', 20, true, 'assets/murcielago.jpg'),
    new Productos('Esqueleto', 25, true, 'assets/esqueleto.jpg'),
    new Productos('Zombi', 30, true, 'assets/zombi.jpg'),
    new Productos('Bruja', 35, true, 'assets/bruja.jpg'),
  ]

  constructor() {}

  comprarProducto(producto: Productos): void {
    if (!producto.getDisponible()) {
      alert(`Lo siento, el producto ${producto.getNombre()} no está disponible.`);
      return;
    }

    alert(`Has comprado: ${producto.getNombre()} por ${producto.getPrecio()}€`);
    producto.setDisponible(false);
  }
}
