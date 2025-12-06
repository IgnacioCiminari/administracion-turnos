import Centro from '../models/Centro.js';
import RepositorioBase from './RepositorioBase.js';

class CentroRepository extends RepositorioBase{
    constructor() {
        super(Centro);
    }

    async obtenerTodosSinPaginar(){
        return this.modelo.findAll();
    }
}

export default new CentroRepository();
