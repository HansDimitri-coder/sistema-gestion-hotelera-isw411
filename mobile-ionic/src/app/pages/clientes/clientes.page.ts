import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonBackButton,
  IonBadge,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

interface ClienteMock {
  id: string;
  nombre: string;
  documento: string;
  telefono: string;
  visitas: number;
}

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonBadge,
  ],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Directorio de Clientes</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-header>
          <ion-card-subtitle>Pantalla 4 · Huéspedes</ion-card-subtitle>
          <ion-card-title>Clientes Registrados</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          Gestión de identidad, contacto e historial de estadías vinculadas a reservaciones.
        </ion-card-content>
      </ion-card>

      <ion-list inset="true">
        <ion-item *ngFor="let cli of clientes">
          <ion-label>
            <h2>{{ cli.nombre }} ({{ cli.id }})</h2>
            <p>Doc: {{ cli.documento }} · Tel: {{ cli.telefono }}</p>
          </ion-label>
          <ion-badge slot="end" color="primary">{{ cli.visitas }} visitas</ion-badge>
        </ion-item>
      </ion-list>
    </ion-content>
  `,
})
export class ClientesPage {
  clientes: ClienteMock[] = [
    { id: 'USR-101', nombre: 'María González', documento: '402-1122334-5', telefono: '809-555-0142', visitas: 3 },
    { id: 'USR-102', nombre: 'Carlos Pérez', documento: '001-9988776-1', telefono: '829-555-0198', visitas: 1 },
    { id: 'USR-103', nombre: 'Sofía Martínez', documento: '402-5544332-0', telefono: '849-555-0177', visitas: 5 },
  ];
}