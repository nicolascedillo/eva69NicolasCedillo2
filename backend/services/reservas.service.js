import db from '../../database/connection.js';

function obtenerTodos(){
    return db.prepare('SELECT * FROM RESERVAS').all();
}

function crear({ codigo, huesped, alojamiento, noches, tarifa_noche }) {
    if (typeof codigo !== 'string' || codigo[3] !== '-') {
        const error = new Error('El código de reserva debe contener un guion en la cuarta posición.');
        error.status = 400;
        throw error;
    }

    if (db.prepare('SELECT 1 FROM RESERVAS WHERE codigo = ?').get(codigo)) {
        const error = new Error('El código de reserva ya existe.');
        error.status = 409;
        throw error;
    }

    let total = noches * tarifa_noche;
    if (noches > 7) total -= total * 0.10;
    if (/^[aeiou]/i.test(alojamiento)) total -= 20;
    if (total < 0) total = 0;
    total = Number(total.toFixed(2));
    const codigo_confirmacion = `${codigo.slice(0, 3)}${huesped.trim().length}${String(noches).slice(-1)}`;

    db
    .prepare('INSERT INTO RESERVAS (codigo,huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion) VALUES (?,?,?,?,?,?,?)')
    .run(codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion);

    return { codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion };
}

export {obtenerTodos,crear};
