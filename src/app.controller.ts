import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { AppService } from './app.service';
import type { Producto } from './producto.interface';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getProductos(): Producto[] {
    return this.appService.getProductos();
  }

  @Post()
  postProducto(@Body() producto : Producto) : string {
    return this.appService.postProducto(producto)
  }

  @Delete()
  deleteProducto(@Body("id") idProducto : number) : string {
    return this.appService.deleteProducto(idProducto)
  }

  @Put()
  putProducto(@Body() updateProducto : Producto) : string {
    return this.appService.putProducto(updateProducto)
  }
}
