import {obtenerTodos,crear} from '../services/reservas.service.js'

function listar(req,res){
    res.json(obtenerTodos())
}

function creacion(req,res){
    const datos = req.body ?? {};
    res.json(crear(datos))
}

export {listar,creacion};