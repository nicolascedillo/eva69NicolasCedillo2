import {obtenerTodos,crear} from '../services/reservas.service.js'

function listar(req,res){
    res.json(obtenerTodos())
}

function creacion(req,res){
    const datos = req.body ?? {};
    try {
        res.status(201).json(crear(datos));
    } catch (error) {
        res.status(error.status ?? 400).json({ error: error.message });
    }
}

export {listar,creacion};
