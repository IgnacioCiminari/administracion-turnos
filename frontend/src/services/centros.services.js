import { api } from './api.js';

const obtenerCentros = async () => {
    try{
        const response = await api.get(
            "/centros"
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener los centros");
        throw new Error(`Error al obtener los centros: ${error.message}`);
    }
}

export default {
    obtenerCentros
};