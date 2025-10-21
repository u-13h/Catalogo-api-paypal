import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export class CatalogoService{
    private apiUrl = 'http://localhost:4000/api/catalogo';
    constructor(private http:HttpClient){}
    obtenerProductos():Observable<any>{
        return this.http.get('${this.apiUrl}/productos');
    }
}