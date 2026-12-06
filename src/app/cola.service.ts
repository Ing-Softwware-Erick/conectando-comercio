import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Producto {
  id: string;
  nombre: string;
  precio: number;
  estado: 'borrador' | 'en_cola' | 'publicado';
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class ColaService {
  // 10 minutos = 600,000 milisegundos. 
  // (Cámbialo a 10000 si quieres probar rápido que funciona en 10 segundos)
  private TIEMPO_ESPERA = 600000; 
  private intervaloId: any;

  constructor() {}

  // Iniciar el proceso
  iniciarCola() {
    if (this.intervaloId) return; // Si ya está corriendo, no hacer nada

    this.intervaloId = setInterval(async () => {
      await this.procesarSiguienteEnCola();
    }, this.TIEMPO_ESPERA);
  }

  // Detener el proceso
  detenerCola() {
    if (this.intervaloId) {
      clearInterval(this.intervaloId);
      this.intervaloId = null;
    }
  }

  // Lógica que revisa y actualiza los productos
  private async procesarSiguienteEnCola() {
    const { value } = await Preferences.get({ key: 'productos_data' });
    if (!value) return;

    let productos: Producto[] = JSON.parse(value);
    // Buscamos el primer producto que esté en cola (los más viejos primero)
    productos.sort((a, b) => a['fechaCreacion'] - b['fechaCreacion']);
    const index = productos.findIndex(p => p.estado === 'en_cola');

    if (index !== -1) {
      // Lo publicamos
      productos[index].estado = 'publicado';
      await Preferences.set({ key: 'productos_data', value: JSON.stringify(productos) });
      
      console.log(`✅ [COLA AUTOMÁTICA] Producto publicado: ${productos[index].nombre}`);
      
      // Refrescamos la vista si el usuario está en "Mis Productos"
      window.dispatchEvent(new CustomEvent('productoPublicado'));
    }
  }
}
