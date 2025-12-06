import { api } from './api.js';

const obtenerSeries = async () => {
    try{
        const response = await api.get(
            "/series/"
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener las series");
        throw new Error(`Eror al obtener las series: ${error.message}`);
    }
}

const obtenerPlataformas = async () => {
    try{
        const response = await api.get(
            "/series/plataformas"
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener las plataformas");
        throw new Error(`Error al obtener las plataformas: ${error.message}`);
    }
}

export default {
    obtenerSeries,
    obtenerPlataformas
};