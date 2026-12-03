import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { ColaService } from './cola.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  constructor(private colaService: ColaService) {}

  ngOnInit() {
    // Arrancamos el temporizador de la cola automática
    this.colaService.iniciarCola();
  }
}
