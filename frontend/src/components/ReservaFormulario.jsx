import {crearReserva} from'../services/reservas.js'
import { useState } from "react";

function ReservaFormulario(){

    const [codigo, setCodigo] = useState("");
    const [huesped, setHuesped] = useState("");
    const [alojamiento, setAlojamiento] = useState("");
    const [noches, setNoches] = useState(0);
    const [tarifa_noche, setTarifa_noche] = useState(0);



    const guardarReserva= async (e) => {
        const datos = {
            codigo: codigo,
            huesped: huesped,
            alojamiento: alojamiento,
            noches: noches,
            tarifa_noche: tarifa_noche
        }

        await crearReserva(datos);
    };
    return(
        <>
            <form onSubmit={guardarReserva}>
                <label>Codigo</label>
                <input
                    type="text"
                    maxLength={200}
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    required
                />

                <br />

                <label>Huesped</label>
                <input
                    type="text"
                    maxLength={200}
                    value={huesped}
                    onChange={(e) => setHuesped(e.target.value)}
                    required
                />

                <br />

                <label>Alojamiento</label>
                <input
                    type="text"
                    maxLength={200}
                    value={alojamiento}
                    onChange={(e) => setAlojamiento(e.target.value)}
                    required
                />

                <br />

                <label>Noches</label>
                <input
                    type="number"
                    value={noches}
                    onChange={(e) => setNoches(e.target.value)}
                    required
                />

                <br />

                <label>Tarifa Noche</label>
                <input 
                    type="number" 
                    value={tarifa_noche}
                    onChange={(e) => setTarifa_noche(e.target.value)}
                    required
                />

                <br />

                <button type="submit">
                    Guardar Reserva
                </button>

            </form>
        </>
    );
}

export default ReservaFormulario;