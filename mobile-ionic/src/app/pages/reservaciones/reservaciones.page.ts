import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

@Component({
  selector: 'app-reservaciones',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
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
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonNote,
  ],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Formulario de Reservación</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-header>
          <ion-card-subtitle>Pantalla 3 · Registro</ion-card-subtitle>
          <ion-card-title>Nueva Reservación</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          Vincula un usuario, una habitación y el rango de fechas de estadía.
        </ion-card-content>
      </ion-card>

      <ion-list inset="true">
        <ion-item>
          <ion-label position="stacked">usuario_id (Huésped)</ion-label>
          <ion-select [(ngModel)]="usuarioId" placeholder="Seleccionar usuario">
            <ion-select-option [value]="101">USR-101 · María González</ion-select-option>
            <ion-select-option [value]="102">USR-102 · Carlos Pérez</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item>
          <ion-label position="stacked">habitacion_id</ion-label>
          <ion-select [(ngModel)]="habitacionId" placeholder="Seleccionar habitación">
            <ion-select-option [value]="1">HAB-1 · 101 (Estándar)</ion-select-option>
            <ion-select-option [value]="2">HAB-2 · 204 (Doble Superior)</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Fecha de entrada (Check-in)</ion-label>
          <ion-input type="date" [(ngModel)]="fechaEntrada"></ion-input>
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Fecha de salida (Check-out)</ion-label>
          <ion-input type="date" [(ngModel)]="fechaSalida"></ion-input>
        </ion-item>
      </ion-list>

      <ion-button expand="block" (click)="simularGuardado()">
        Confirmar Reservación
      </ion-button>

      <ion-note class="ion-padding-top" *ngIf="mensajeConfirmacion" style="display:block;">
        {{ mensajeConfirmacion }}
      </ion-note>
    </ion-content>
  `,
})
export class ReservacionesPage {
  usuarioId: number | null = 101;
  habitacionId: number | null = 1;
  fechaEntrada = '2026-12-26';
  fechaSalida = '2026-12-29';
  mensajeConfirmacion = '';

  simularGuardado(): void {
    this.mensajeConfirmacion = `Vista previa: reserva para usuario_id=${this.usuarioId}, habitacion_id=${this.habitacionId} (${this.fechaEntrada} → ${this.fechaSalida}).`;
  }
}