export interface Habitacion {
  id: number;
  numero: string;
  tipo: 'SIMPLE' | 'DOBLE' | 'SUITE' | string;
  precioNoche: number;
  capacidad: number;
  estado: 'DISPONIBLE' | 'OCUPADA' | 'MANTENIMIENTO' | string;
}

export interface Reserva {
  id: number;
  habitacionId: number;
  nombreHuesped: string;
  correoHuesped: string;
  fechaEntrada: string;
  fechaSalida: string;
  estado: 'CONFIRMADA' | 'PENDIENTE' | 'CANCELADA' | string;
}
  