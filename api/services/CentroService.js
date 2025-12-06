import CentroRepository from "../repositories/CentroRepository.js";

class CentroService{
    static async obtenerTodosSinPaginar(){
        return CentroRepository.obtenerTodosSinPaginar();
    }
} 

export default CentroService;
