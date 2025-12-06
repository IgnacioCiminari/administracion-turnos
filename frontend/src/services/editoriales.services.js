import { api } from './api.js';

const obtenerEditoriales = async () => {
    try{
        const response = await api.get(
            "/editoriales"
        );

        return response.data;
    }catch(error){
        console.error("Error al obtener las editoriales");
        throw new Error(`Error al obtener las editoriales: ${error.message}`);
    }
}

export default {
    obtenerEditoriales
};