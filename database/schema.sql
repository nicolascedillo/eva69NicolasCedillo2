CREATE TABLE IF NOT EXISTS RESERVAS (
    codigo TEXT NOT NULL PRIMARY KEY,
    huesped TEXT NOT NULL,
    alojamiento TEXT NOT NULL,
    noches INTEGER NOT NULL,
    tarifa_noche INTEGER NOT NULL,
    total INTEGER NOT NULL,
    codigo_confirmacion TEXT NOT NULL
);