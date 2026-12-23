import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonButton,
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
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { Habitacion, Reserva } from '../models/hotel.models';
import { HotelService } from '../services/hotel.service';

type VistaHotel = 'habitaciones' | 'nueva-reserva' | 'mis-reservas';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonList,
    IonItem,
    IonInput,
  ],
})
export class HomePage {
  vista: VistaHotel = 'habitaciones';
  habitaciones: Habitacion[] = [];
  reservas: Reserva[] = [];
  habitacionSeleccionada: Habitacion | null = null;

  nuevaReserva = {
    habitacionId: 1,
    nombreHuesped: '',
    correoHuesped: '',
    fechaEntrada: '2026-12-22',
    fechaSalida: '2026-12-24',
  };

  constructor(private readonly hotelService: HotelService) {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.habitaciones = this.hotelService.getHabitaciones();
    this.reservas = this.hotelService.getReservas();
  }

  seleccionarHabitacion(habitacion: Habitacion): void {
    this.habitacionSeleccionada = habitacion;
    this.nuevaReserva.habitacionId = habitacion.id;
    this.vista = 'nueva-reserva';
  }

  crearReserva(): void {
    const nombreHuesped = this.nuevaReserva.nombreHuesped.trim();
    const correoHuesped = this.nuevaReserva.correoHuesped.trim();

    if (!nombreHuesped || !correoHuesped) {
      return;
    }

    this.hotelService.crearReserva({
      habitacionId: Number(this.nuevaReserva.habitacionId),
      nombreHuesped,
      correoHuesped,
      fechaEntrada: this.nuevaReserva.fechaEntrada,
      fechaSalida: this.nuevaReserva.fechaSalida,
    });

    this.cargarDatos();
    this.nuevaReserva.nombreHuesped = '';
    this.nuevaReserva.correoHuesped = '';
    this.vista = 'mis-reservas';
  }
}