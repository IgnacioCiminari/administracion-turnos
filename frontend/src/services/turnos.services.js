import { api } from './api.js';


const obtenerEspecialidades = async () => {
    try{
        const response = await api.get(
            "/turnos/especialidades"
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener las especialidades");
        throw new Error(error.response.data.error);
    }
}

const obtenerPorId = async (id) => {
    try{
        const response = await api.get(
            `/turnos/${id}`
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener el turno");
        throw new Error(error.response.data);
    }
}

const obtenerProximosTurnos = async () => {
    try{
        const response = await api.get(
            "/turnos/proximos"
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener los proximos turnos");
        throw new Error(error.response.data.error);
    }
}

const obtenerTurnosConFiltros = async ({ texto = "", especialidad = "", fechaEspecifica = "", idCentro = "", estado = ""} = {}) => {
    try{
        const response = await api.get(
            `/turnos/filtrar?texto=${texto}&&especialidad=${especialidad}&&fechaEspecifica=${fechaEspecifica}&&idCentro=${idCentro}&&estado=${estado}`
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener los turnos con filtros");
        throw new Error(error.response.data.error);
    }
}

const crearTurno = async (turno) => {
    try{
        const response = await api.post(
            "/turnos",
            {
                profesional: turno.profesional,
                especialidad: turno.especialidad,
                fecha: turno.fecha,
                hora: turno.hora,
                consultorio: turno.consultorio,
                idCentro: Number(turno.idCentro),
                estado: turno.estado
            }
        );

        return response.data;
    }catch(error){
        console.error(`Error al crear el turno: ${error.message}`);
        throw new Error(error.response.data.error);
    }
}

const acutalizarTurno = async (id, turno) => {
    try{
        const response = await api.put(
            `/turnos/${id}`,
            {
                profesional: turno.profesional,
                especialidad: turno.especialidad,
                fecha: turno.fecha,
                hora: turno.hora,
                consultorio: turno.consultorio,
                idCentro: Number(turno.idCentro),
                estado: turno.estado
            }
        );

        return response.data;
    }catch(error){
        console.error(`Error al modificar el turno: ${error.message}`);
        throw new Error(error.response.data.error);
    }
}

const eliminarTurno = async (id) => {
    try{
        const response = await api.delete(
            `/turnos/${id}`
        );

        return response.data;
    }catch(error){
        console.error(`Error al eliminar el turno con id ${id}`);
        throw new Error(error.response.data.error);
    }
}

const crearPopulares = async (turno) => {
    try{
        const response = await api.post(
            `/turnos/populares`,
            {
                profesional: turno.profesional,
                especialidad: turno.especialidad,
                fecha: turno.fecha,
                consultorio: turno.consultorio,
                idCentro: Number(turno.idCentro),
            }
        );

        return response.data.success
    }catch(error){
        console.error(`Error al crear los turnos populares`);
        throw new Error(error.response.data.error);
    }
}

export default {
    obtenerEspecialidades,
    obtenerPorId,
    obtenerProximosTurnos,
    obtenerTurnosConFiltros,
    crearTurno,
    acutalizarTurno,
    eliminarTurno,
    crearPopulares
};
