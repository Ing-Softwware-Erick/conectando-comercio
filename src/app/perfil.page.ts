import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, 
  IonList, IonItem, IonLabel, IonIcon, IonButton 
} from '@ionic/angular';
import { Preferences } from '@capacitor/preferences';
import { addIcons } from 'ionicons';
import { storefrontOutline, callOutline, mailOutline, cardOutline, documentTextOutline } from 'ionicons/icons';

export interface Comerciante {
  nombreNegocio: string;
  nombreResponsable: string;
  telefono: string;
  correo: string;
  documento: string;
  infoPago: string;
}

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, 
    IonList, IonItem, IonLabel, IonIcon, IonButton
  ]
})
export class PerfilPage implements OnInit {
  comerciante: Comerciante | null = null;

  constructor(private cdr: ChangeDetectorRef) {
    addIcons({ storefrontOutline, callOutline, mailOutline, cardOutline, documentTextOutline });
  }

  ngOnInit() {
    this.cargarPerfil();
  }

  async cargarPerfil() {
    const { value } = await Preferences.get({ key: 'comerciante_data' });
    if (value) {
      this.comerciante = JSON.parse(value);
      setTimeout(() => this.cdr.detectChanges(), 100);
    }
  }
}
