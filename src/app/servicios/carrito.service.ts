import { Injectable, signal } from '@angular/core';
import { Product } from '../modelo/product';
import { HttpClient } from '@angular/common/http';
import { CarritoComponent } from '../componentes/carrito/carrito.component';
import { firstValueFrom } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class CarritoService {

  private productosSignal = signal<Product[]>([]);


  productos = this.productosSignal.asReadonly();
  constructor(private http: HttpClient) {}

  agregar(producto: Product) {
    this.productosSignal.update(lista => [...lista, producto]);
  }


async comprar (productos: Product[]){
   for(let i=0; i<productos.length; i++){
   let producto = productos[i];
   this.http.post('http://localhost:4000/api/catalogo/compra', { cantidadcarrito: producto.cantidadcarrito, id: producto.id })
  .subscribe({
    next: () => console.log('Cantidad disminuida en DB'),
    error: err => console.error(err)
  });

}

let total = this.total() || 1;
console.log(total);

await firstValueFrom(this.http.post('http://localhost:4000/api/catalogo/token', {}));
console.log('Token obtenido');

const res: any = await firstValueFrom(this.http.post('http://localhost:4000/api/catalogo/orden', { total }));
const link = res.links.find((link: any) => link.rel === 'approve');
console.log(link);
window.location.href = link.href;

console.log('Pago realizado');


}

  quitar(product: Product) {
    if(product.cantidadcarrito > 1){
      product.cantidadcarrito--;
    }
    else{
      this.productosSignal.update(lista =>
    lista.filter(p => p.id !== product.id)
      );
    }
 
  }

  vaciar() {
    this.productosSignal.set([]);
  }

  total() {
    return this.productosSignal().reduce((acc, p) => acc + p.price, 0);
  }

  public exportarXML() {
    const productos = this.productosSignal();

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<recibo>\n`;

    for (const p of productos) {
      xml += `  <producto>\n`;
      xml += `    <id>${p.id}</id>\n`;
      xml += `    <nombre>${p.name}</nombre>\n`;
      xml += `    <precio>${p.price}</precio>\n`;
      xml += `    <cantidad>${p.cantidadcarrito}</precio>\n`;
      if (p.descripcion) {
        xml += `    <descripcion>${p.descripcion}</descripcion>\n`;
      }
      xml += `  </producto>\n`;
    }

    xml += `  <total>${this.total()}</total>\n`;
    xml += `</recibo>`;

    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'recibo.xml';
    a.click();

    URL.revokeObjectURL(url);
  }

  

}

