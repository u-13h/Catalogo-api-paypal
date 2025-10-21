import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Product } from "../modelo/product";
import { lastValueFrom } from "rxjs";

@Injectable({
  providedIn: "root"
})
export class ProductoServicio {
  private apiUrl = "http://localhost:4000/api/catalogo/productos";

  constructor(private http: HttpClient) {}

  async getProductos(): Promise<Product[]> {
    const response = await lastValueFrom(this.http.get<Product[]>(this.apiUrl));
    console.log("Productos desde BD:", response);
    
    return response.map(p => ({
    ...p,
    price: Number(p.price) || 0
  }));
  }
}
