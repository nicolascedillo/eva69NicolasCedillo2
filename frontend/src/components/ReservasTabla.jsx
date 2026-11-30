import {listarReservas} from '../services/reservas.js'
import {useState, useEffect} from 'react'

function ReservasTabla(){

    const [reservas, setReservas] = useState([]);

    useEffect(() => {

        async function obtReservas(){
            try{
                const datos = await listarReservas();
                setReservas(datos);
            }catch(err){

            }

        }

        obtReservas();
    },[]);

    return(
        <>
            <table>
            <thead>
                <tr>
                <th>codigo</th>
                <th>huesped</th>
                <th>alojamiento</th>
                <th>noches</th>
                <th>tarifa por noche</th>
                <th>total</th>
                <th>Codigo confirmacion</th>
                </tr>
            </thead>

            <tbody>

                {reservas.map((i) => (
                <tr>
                    <td>{i.codigo}</td>
                    <td>{i.huesped}</td>
                    <td>{i.alojamiento}</td>
                    <td>{i.noches}</td>
                    <td>{i.tarifa_noche}</td>
                    <td>{i.total}</td>
                    <td>{i.codigo_confirmacion}</td>
                    <td>
                    </td>
                </tr>
                ))}

            </tbody>
            </table>
        </>
    );

}

export default ReservasTabla;