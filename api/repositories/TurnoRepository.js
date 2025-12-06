import Turno from '../models/Turno.js';
import Centro from '../models/Centro.js';
import RepositorioBase from './RepositorioBase.js';
import { Model, Op } from 'sequelize';

class TurnoRepository extends RepositorioBase{
    constructor(){
        super(Turno);
    }

    async obtenerProximos(){
        const where = {};

        where.fecha = {[Op.gte]: new Date().toISOString().split('T')[0]}

        return this.modelo.findAll({
            where,
            include: {
                model: Centro,
                as: "centro"
            },
            limit: 30,
            order: [
                ["fecha", "ASC"],
                ["hora", "ASC"]
            ]
        })
    }

    async obtenerConFiltros({ texto = "", especialidad = "", idCentro = "", fechaEspecifica = "", estado = "" } = {}){
        const where = {};

        if (texto){
            where.profesional = {[Op.like]: `%${texto}%`}           
        }

        if (especialidad){
            where.especialidad = {[Op.eq]: especialidad}
        }

        if (idCentro){
            where.idCentro = {[Op.eq]: Number(idCentro)}
        }

        const hoy = new Date().toISOString().split('T')[0];
        if (fechaEspecifica){
            where.fecha = {
                [Op.eq]: fechaEspecifica,
                [Op.gte]: hoy
             }
        }else{
            where.fecha = {[Op.gte]: hoy}
        }

        if (estado){
            where.estado = {[Op.eq]: estado}
        }

        return this.modelo.findAll({
            where,
            include: {
                model: Centro,
                as: "centro"
            },
            order: [
                ["fecha", "ASC"],
                ["hora", "ASC"]
            ]
        });
    }

    async obtenerTodosSinPaginar(){
        return this.modelo.findAll({
            include: {
                model: Centro,
                as: "centro"
            }
        });
    }

    async obtenerEspecialidades(){
        return this.modelo.findAll({
            attributes: ['especialidad'],
            group: ['especialidad']
        });
    }

    async obtenerUno(id){
        return this.modelo.findByPk(id, {
            include: {
                model: Centro,
                as: "centro"
            }
        })
    }
}

export default new TurnoRepository();
