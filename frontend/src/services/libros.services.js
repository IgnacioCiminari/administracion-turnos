import { api } from './api.js';


const obtenerUltimosLibros = async () => {
    try{
        const response = await api.get(
            "/libros"
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener los últimos libros");
        throw new Error(error.response.data.error);
    }
}

const obtenerLibrosConFiltros = async ({ texto = "", idEditorial = "", puntuacion = "", copiasVendidas = ""} = {}) => {
    try{
        const response = await api.get(
            `/libros/filtrar?texto=${texto}&&idEditorial=${idEditorial}&&puntuacion=${puntuacion}&&copiasVendidas=${copiasVendidas}`
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener los libros con filtros");
        throw new Error(error.response.data.error);
    }
}

const crearLibro = async (libro) => {
    try{
        const response = await api.post(
            "/libros",
            {
                titulo: libro.titulo,
                autor: libro.autor,
                anioPublicacion: Number(libro.anioPublicacion),
                genero: libro.genero,
                idEditorial: Number(libro.idEditorial),
                ISBN: libro.ISBN,
                puntuacion: Number(libro.puntuacion),
                copiasVendidas: Number(libro.copiasVendidas)
            }
        );

        return response.data;
    }catch(error){
        console.error(`Error al crear el libro: ${error.message}`);
        throw new Error(error.response.data.error);
    }
}

const acutalizarLibro = async (id, libro) => {
    try{
        const response = await api.put(
            `/libros/${id}`,
            {
                titulo: libro.titulo,
                autor: libro.autor,
                anioPublicacion: Number(libro.anioPublicacion),
                genero: libro.genero,
                idEditorial: Number(libro.idEditorial),
                ISBN: libro.ISBN,
                puntuacion: Number(libro.puntuacion),
                copiasVendidas: Number(libro.copiasVendidas)
            }
        );

        return response.data;
    }catch(error){
        console.error(`Error al modificar el libro: ${error.message}`);
        throw new Error(error.response.data.error);
    }
}

const eliminarLibro = async (id) => {
    try{
        const response = await api.delete(
            `/libros/${id}`
        );

        return response.data;
    }catch(error){
        console.error(`Error al eliminar el libro con id ${id}`);
        throw new Error(error.response.data.error);
    }
}

export default {
    obtenerUltimosLibros,
    obtenerLibrosConFiltros,
    crearLibro,
    acutalizarLibro,
    eliminarLibro
};
