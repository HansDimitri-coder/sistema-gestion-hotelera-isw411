from django.shortcuts import render
from .models import Habitacion


def lista_habitaciones(request):
    habitaciones = Habitacion.objects.all()
    return render(request, 'reservaciones/lista_habitaciones.html', {'habitaciones': habitaciones})