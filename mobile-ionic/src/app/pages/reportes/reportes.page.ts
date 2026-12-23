import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonBackButton,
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
  IonNote,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

@Component({
  selector: 'app-reportes',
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
    IonNote,
  ],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Reportes Operativos</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-header>
          <ion-card-subtitle>Pantalla 5 · Indicadores</ion-card-subtitle>
          <ion-card-title>Resumen de Ocupación e Ingresos</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          Vista consolidada para auditoría, control de reservas activas y estimación por período.
        </ion-card-content>
      </ion-card>

      <ion-list inset="true">
        <ion-item>
          <ion-label>
            <h2>Ocupación actual</h2>
            <p>Habitaciones ocupadas vs. inventario total</p>
          </ion-label>
          <ion-note slot="end">67%</ion-note>
        </ion-item>
        <ion-item>
          <ion-label>
            <h2>Reservas activas</h2>
            <p>Check-in programados y en curso</p>
          </ion-label>
          <ion-note slot="end">12</ion-note>
        </ion-item>
        <ion-item>
          <ion-label>
            <h2>Ingresos estimados (mes)</h2>
            <p>Basado en tarifas vigentes</p>
          </ion-label>
          <ion-note slot="end">\$4,850</ion-note>
        </ion-item>
      </ion-list>
    </ion-content>
  `,
})
export class ReportesPage {}