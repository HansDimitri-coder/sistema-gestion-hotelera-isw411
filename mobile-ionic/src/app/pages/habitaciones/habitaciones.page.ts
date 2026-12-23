import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonBackButton,
  IonBadge,
  IonButton,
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

interface HabitacionMock {
  numero: string;
  tipo: string;
  precio_noche: number;
  capacidad: number;
  estado: 'Disponible' | 'Ocupada' | 'Limpieza';
}

@Component({
  selector: 'app-habitaciones',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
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
    IonButton,
  ],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Listado de Habitaciones</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-header>
          <ion-card-subtitle>Pantalla 2 · Inventario</ion-card-subtitle>
          <ion-card-title>Habitaciones Registradas</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          Consulta de tarifa por noche, capacidad, estado actual y acceso rápido a reserva.
        </ion-card-content>
      </ion-card>

      <ion-list inset="true">
        <ion-item *ngFor="let hab of habitaciones">
          <ion-label>
            <h2>Hab. {{ hab.numero }} · {{ hab.tipo }}</h2>
            <p>Tarifa: \${{ hab.precio_noche }}/noche · Capacidad: {{ hab.capacidad }} pers.</p>
          </ion-label>
          <ion-badge slot="end" [color]="getColorEstado(hab.estado)">
            {{ hab.estado }}
          </ion-badge>
        </ion-item>
      </ion-list>

      <ion-button expand="block" routerLink="/reservaciones">
        Ir a Formulario de Reservación
      </ion-button>
    </ion-content>
  `,
})
export class HabitacionesPage {
  habitaciones: HabitacionMock[] = [
    { numero: '101', tipo: 'Estándar', precio_noche: 75, capacidad: 2, estado: 'Disponible' },
    { numero: '204', tipo: 'Doble Superior', precio_noche: 110, capacidad: 4, estado: 'Ocupada' },
    { numero: '302', tipo: 'Suite Ejecutiva', precio_noche: 165, capacidad: 3, estado: 'Limpieza' },
  ];

  getColorEstado(estado: HabitacionMock['estado']): string {
    if (estado === 'Disponible') return 'success';
    if (estado === 'Ocupada') return 'warning';
    return 'medium';
  }
}