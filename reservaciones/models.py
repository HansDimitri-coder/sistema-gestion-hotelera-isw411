from django.db import models


class Habitacion(models.Model):
    TIPOS_HABITACION = [
        ('SIMPLE', 'Simple'),
        ('DOBLE', 'Doble'),
        ('SUITE', 'Suite'),
    ]

    ESTADOS_HABITACION = [
        ('DISPONIBLE', 'Disponible'),
        ('OCUPADA', 'Ocupada'),
        ('MANTENIMIENTO', 'Mantenimiento'),
    ]

    numero = models.CharField(max_length=10, unique=True)
    tipo = models.CharField(max_length=20, choices=TIPOS_HABITACION, default='SIMPLE')
    precio_noche = models.DecimalField(max_digits=8, decimal_places=2)
    capacidad = models.PositiveIntegerField(default=2)
    estado = models.CharField(max_length=20, choices=ESTADOS_HABITACION, default='DISPONIBLE')

    def __str__(self):
        return f"Habitación {self.numero} ({self.get_tipo_display()})"


class Reserva(models.Model):
    habitacion = models.ForeignKey(Habitacion, on_delete=models.CASCADE, related_name='reservas')
    nombre_huesped = models.CharField(max_length=120)
    correo_huesped = models.EmailField()
    fecha_entrada = models.DateField()
    fecha_salida = models.DateField()
    creada_en = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.nombre_huesped} - {self.habitacion}"