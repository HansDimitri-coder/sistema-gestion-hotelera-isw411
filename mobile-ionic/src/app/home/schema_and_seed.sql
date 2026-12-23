CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre VARCHAR(120) NOT NULL,
    correo VARCHAR(150) NOT NULL UNIQUE,
    rol VARCHAR(20) NOT NULL DEFAULT 'HUESPED'
);

CREATE TABLE IF NOT EXISTS habitaciones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    numero VARCHAR(10) NOT NULL UNIQUE,
    tipo VARCHAR(20) NOT NULL,
    precio_noche DECIMAL(8,2) NOT NULL,
    capacidad INTEGER NOT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'DISPONIBLE'
);

CREATE TABLE IF NOT EXISTS reservas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    habitacion_id INTEGER NOT NULL,
    fecha_entrada DATE NOT NULL,
    fecha_salida DATE NOT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'CONFIRMADA',
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (habitacion_id) REFERENCES habitaciones(id)
);

INSERT INTO usuarios (nombre, correo, rol) VALUES
    ('Ana Pérez', 'ana.perez@ejemplo.com', 'HUESPED'),
    ('Carlos Gómez', 'carlos.gomez@ejemplo.com', 'HUESPED'),
    ('Recepción Hotel', 'recepcion@hotel.com', 'ADMIN');

INSERT INTO habitaciones (numero, tipo, precio_noche, capacidad, estado) VALUES
    ('101', 'SIMPLE', 65.00, 1, 'DISPONIBLE'),
    ('202', 'DOBLE', 110.00, 2, 'DISPONIBLE'),
    ('305', 'SUITE', 220.00, 4, 'OCUPADA');

INSERT INTO reservas (usuario_id, habitacion_id, fecha_entrada, fecha_salida, estado) VALUES
    (1, 1, '2026-12-22', '2026-12-24', 'CONFIRMADA'),
    (2, 2, '2026-12-23', '2026-12-26', 'CONFIRMADA'),
    (1, 3, '2026-12-27', '2026-12-30', 'PENDIENTE');
