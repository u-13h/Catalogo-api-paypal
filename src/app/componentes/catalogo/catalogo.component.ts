import { Component, OnInit, inject, ChangeDetectorRef } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Product } from "../../modelo/product";
import { HttpClientModule } from "@angular/common/http";
import { ProductoServicio } from "../../servicios/product.service";
import { CarritoService } from '../../servicios/carrito.service';
import { CarritoComponent } from "../carrito/carrito.component";


@Component({
  selector: 'app-catalogo',
  imports: [CommonModule, CarritoComponent, HttpClientModule],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css'],
  standalone: true
})
export class CatalogoComponent implements OnInit {
  private duplicado:boolean = false;
  private carritoService = inject(CarritoService);
  productos: Product[] = [];


  constructor(private productoServicio: ProductoServicio, private cd: ChangeDetectorRef) {}

  async ngOnInit() {
    try {
      this.productos = await this.productoServicio.getProductos();
      console.log('Productos cargados:', this.productos);
      this.cd.detectChanges(); 
    } catch (err) {
      console.error('Error cargando productos', err);
    }
  }

  agregar(producto: Product) {
  this.duplicado = false;
  const carrito = this.carritoService.productos(); 

  for(let i=0;i<carrito.length;i++){ 
    if(carrito[i].name == producto.name){
      carrito[i].cantidadcarrito = (carrito[i].cantidadcarrito ?? 1) + 1;
      this.duplicado = true;
      break;
    }
    else{
      this.duplicado = false;
    }
  }

  if(!this.duplicado){
    producto.cantidadcarrito = 1;
    this.carritoService.agregar(producto);
  }


  
}


  trackById(index: number, item: Product) {
    return item.id;
  }
}
