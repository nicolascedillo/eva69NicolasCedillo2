import db from '../../database/connection.js';

function obtenerTodos(){
    return db.prepare('SELECT * FROM RESERVAS').all();
}

function crear({ codigo,huesped, alojamiento, noches, tarifa_noche}){

    const total = noches*tarifa_noche;

    const codigo_confirmacion = codigo + huesped.length + (noches/10);
    const resultado  = db
    .prepare('INSERT INTO RESERVAS (codigo,huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion) VALUES (?,?,?,?,?,?,?)')
    .run(codigo,huesped,alojamiento,noches,tarifa_noche,total,codigo_confirmacion);
}

export {obtenerTodos,crear};