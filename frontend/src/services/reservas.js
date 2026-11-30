const API_URL = 'http://localhost:3000/api/reservas';

export async function listarReservas(){

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Error al cargar las reservas");
    }

    return response.json();
}

export async function crearReserva(reserva){
    const response = await fetch(`${API_URL}/tareas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reserva)
    });

    if (!response.ok) {
        throw new Error("Error al guardar la reserva");
    }

    return response.json();
}