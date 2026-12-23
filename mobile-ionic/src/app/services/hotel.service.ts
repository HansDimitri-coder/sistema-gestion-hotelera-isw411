import { Injectable } from '@angular/core';
import { Habitacion, Reserva } from '../models/hotel.models';

@Injectable({ providedIn: 'root' })
export class HotelService {
  private habitaciones: Habitacion[] = [
    { id: 1, numero: '101', tipo: 'SIMPLE', precioNoche: 65, capacidad: 1, estado: 'DISPONIBLE' },
    { id: 2, numero: '202', tipo: 'DOBLE', precioNoche: 110, capacidad: 2, estado: 'DISPONIBLE' },
    { id: 3, numero: '305', tipo: 'SUITE', precioNoche: 220, capacidad: 4, estado: 'OCUPADA' },
  ];

  private reservas: Reserva[] = [
    {
      id: 1,
      habitacionId: 1,
      nombreHuesped: 'Ana Pérez',
      correoHuesped: 'ana.perez@ejemplo.com',
      fechaEntrada: '2026-12-22',
      fechaSalida: '2026-12-24',
      estado: 'CONFIRMADA',
    },
  ];

  getHabitaciones(): Habitacion[] {
    return this.habitaciones;
  }

  getHabitacionById(id: number): Habitacion | undefined {
    return this.habitaciones.find((h) => h.id === id);
  }

  getReservas(): Reserva[] {
    return this.reservas;
  }

  crearReserva(reserva: Omit<Reserva, 'id' | 'estado'>): Reserva {
    const nueva: Reserva = {
      ...reserva,
      id: this.reservas.length + 1,
      estado: 'CONFIRMADA',
    };
    this.reservas.unshift(nueva);
    return nueva;
  }
} 