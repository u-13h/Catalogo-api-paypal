import { Component } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pago-exitoso',
  templateUrl: '../pago/pagoexitoso.html'
})
export class PagoExitosoComponent {
constructor(private carritoService: CarritoService) {
    this.carritoService.exportarXML();
  }
  regresar() {
    window.location.href = 'http://localhost:4200/';
  }
}
