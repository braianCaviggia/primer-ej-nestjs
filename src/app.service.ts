import { Injectable } from '@nestjs/common';
import { Producto } from './producto.interface';

@Injectable()
export class AppService {

  private productos: Producto[] = [
    { id: 1, nombre: "Pan 1kg", precio: 2000, disponible: true },
    { id: 2, nombre: "Queso 1kg", precio: 8000, disponible: true },
    { id: 3, nombre: "Huevo 12U", precio: 2300, disponible: false },
    { id: 4, nombre: "Galletitas Surtidas 360g", precio: 1600, disponible: true },
    { id: 5, nombre: "Leche 1LT", precio: 1400, disponible: false },
  ]

  getProductos(): Producto[] {
    return this.productos;
  }

  postProducto(producto : Producto) : string {
    this.productos.push(producto)
    return `Se agrego el producto ${producto.nombre} correctamente`
  }

  deleteProducto(idProducto : number) : string {
    const index = this.productos.findIndex(p => p.id == idProducto) 
    const producto = this.productos[index]
      if (index !== -1) {
        this.productos.splice(index, 1); 
        return `Se elimino el producto ${producto.nombre} correctamente`
      } else {
        return "No se encontro el producto"
      }
    }

    putProducto(updateProducto : Producto) : string {
       const index = this.productos.findIndex(p => p.id == updateProducto.id || p.nombre == updateProducto.nombre) //actualizo por id o nombre
       if (index !== -1) {
        this.productos[index] = updateProducto
        return `Se actualizo el producto ${updateProducto.nombre} correctamente`
       } else {
        return "No se encontro el producto"
       }
    }
  }
