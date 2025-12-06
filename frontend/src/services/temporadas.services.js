import { api } from './api.js';


const obtenerUltimasTemporadas = async () => {
    try{
        const response = await api.get(
            "/temporadas"
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener las últimas temporadas");
        throw new Error(`Error al obtener las últimas temporadas: ${error.message}`);
    }
}

const obtenerTemporadasConFiltros = async ({ titulo = "", plataforma = "", genero = "", puntuacionIMDb = "", esOriginal = "" } = {}) => {
    try{
        const esOriginalNumber = esOriginal ? 1 : "";
        console.log(`/temporadas/filtrar?titulo=${titulo}&&plataforma=${plataforma}&&genero=${genero}&&puntuacionIMDb=${puntuacionIMDb}&&esOriginal=${esOriginalNumber}`)
        const response = await api.get(
            `/temporadas/filtrar?titulo=${titulo}&&plataforma=${plataforma}&&genero=${genero}&&puntuacionIMDb=${puntuacionIMDb}&&esOriginal=${esOriginalNumber}`
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener las temporadas con filtros");
        throw new Error(`Error al obtener las temporadas con Filtros: ${error.message}`);
    }
}

const crearTemporada = async (temporada) => {
    try{
        const response = await api.post(
            "/temporadas",
            {
                idSerie: Number(temporada.idSerie),
                numero: Number(temporada.numero),
                episodios: Number(temporada.episodios),
                anioEstreno: Number(temporada.anioEstreno),
                genero: temporada.genero,
                creador: temporada.creador,
                puntuacionIMDb: Number(temporada.puntuacionIMDb),
                esOriginal: temporada.esOriginal ? 1 : 0
            }
        );

        return response.data;
    }catch(error){
        console.error(`Error al crear la temporada: ${error.message}`);
        throw new Error(`Error al crear la temporada: ${error.message}`);
    }
}

const acutalizarTemporada = async (id, temporada) => {
    try{
        const response = await api.put(
            `/temporadas/${id}`,
            {
                idSerie: Number(temporada.idSerie),
                numero: Number(temporada.numero),
                episodios: Number(temporada.episodios),
                anioEstreno: Number(temporada.anioEstreno),
                genero: temporada.genero,
                creador: temporada.creador,
                puntuacionIMDb: Number(temporada.puntuacionIMDb),
                esOriginal: temporada.esOriginal ? 1 : 0
            }
        );

        return response.data;
    }catch(error){
        console.error(`Error al modificar la temporada: ${error.message}`);
        throw new Error(`Error al modificar la temporada: ${error.message}`);
    }
}

const eliminarTemporada = async (id) => {
    try{
        const response = await api.delete(
            `/temporadas/${id}`
        );

        return response.data;
    }catch(error){
        console.error(`Error al eliminar la temporada con id ${id}`);
        throw new Error(`Error al eliminar la temporada con id ${id}: ${error.message}`);
    }
}

export default {
    obtenerUltimasTemporadas,
    obtenerTemporadasConFiltros,
    crearTemporada,
    acutalizarTemporada,
    eliminarTemporada
};
