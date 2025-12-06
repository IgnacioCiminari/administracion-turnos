import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'react-toastify';
import { Formulario } from '../components/Formulario.jsx';
import turnosServices from '../services/turnos.services.js';

export const NuevoTurno = () => {
    const navigate = useNavigate();
    const { id = "" } = useParams();
    const [turno, setTurno] = useState({});

    useEffect(() => {
        if (id){
            turnosServices.obtenerPorId(id)
                .then((serverTurno) => setTurno(serverTurno))
                .catch( error => console.error(error) );
        }
    }, [id]);


    const onCancel = () => {
        navigate("/turnos")
    }

    const onSubmit = async (data) => {
        try{
            await turnosServices.crearTurno(data);
            toast.success("Turno creado con éxito ✅");
            navigate("/turnos");
        }catch(error){
            toast.error(`${error} ❌`);
            console.error(error);
        } 
    }

    return (
        <div className="container">
            <h3 className="mb-4">
                Nuevo Turno
            </h3>

            <Formulario 
                onSubmit={onSubmit}
                onCancel={onCancel}
                turno={turno}
                tituloBoton={"Agregar"}
            />
        </div>
    )
}
