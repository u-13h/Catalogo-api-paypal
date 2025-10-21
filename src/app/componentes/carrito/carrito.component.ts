import { Component, computed, inject } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../modelo/product';
import { CatalogoComponent } from '../catalogo/catalogo.component';


@Component({
  selector: 'app-carrito',
  standalone: true,
   imports: [CurrencyPipe],
  templateUrl: './carrito.component.html'
})
export class CarritoComponent {
  private carritoService = inject(CarritoService);

  carrito = this.carritoService.productos;
  total = computed(() => this.carritoService.total());

  quitar(producto: Product) {
    this.carritoService.quitar(producto);
  }

  vaciar() {
    this.carritoService.vaciar();
  }

  comprar(){
  const productos = this.carritoService.productos();
  this.carritoService.comprar(productos);
  }
  

}
