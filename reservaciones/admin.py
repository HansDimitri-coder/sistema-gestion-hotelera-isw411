from django.contrib import admin
from .models import Habitacion, Reserva


@admin.register(Habitacion)
class HabitacionAdmin(admin.ModelAdmin):
    list_display = ('numero', 'tipo', 'precio_noche', 'capacidad', 'estado')
    list_filter = ('tipo', 'estado')
    search_fields = ('numero',)


@admin.register(Reserva)
class ReservaAdmin(admin.ModelAdmin):
    list_display = ('nombre_huesped', 'habitacion', 'fecha_entrada', 'fecha_salida')
    list_filter = ('fecha_entrada', 'fecha_salida')
    search_fields = ('nombre_huesped', 'correo_huesped')