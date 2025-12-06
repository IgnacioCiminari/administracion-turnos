import HttpError from '../util/HttpError.js';
import TurnoRepository from '../repositories/TurnoRepository.js';
import CentroRepository from '../repositories/CentroRepository.js';

class TurnoService{
    static async obtenerProximos(){
        return TurnoRepository.obtenerProximos();
    }

    static async listar(){
        return TurnoRepository.obtenerTodosSinPaginar();
    }

    static async obtenerConFiltros(filtros){
        if (filtros.texto){
            this.validarTexto("texto", filtros.texto);
        }
        
        if (filtros.especialidad){
            this.validarTextoNoVacio("especialidad", filtros.especialidad);
        }

        if (filtros.idCentro){
            this.validarEnteroPositivo("idCentro", Number(filtros.idCentro));
            await this.validarIdCentro(Number(filtros.idCentro))
        }

        if (filtros.fechaEspecifica){
            this.validarFechaFutura("fechaEspecifica", filtros.fechaEspecifica);
        }

        if (filtros.estado){
            this.validarEstado("estado", filtros.estado);
        }

        return TurnoRepository.obtenerConFiltros(filtros);
    }

    static async crear(data){
        this.validarTextoNoVacio("profesional", data.profesional);
        this.validarTextoNoVacio("especialidad", data.especialidad);
        this.validarFechaFutura("fecha", data.fecha);
        this.validarHora("hora", data.hora);
        this.validarConsultorio("consultorio", data.consultorio);

        if (!data.estado){
            data.estado = "disponible";
        }
        
        this.validarEstado("estado", data.estado);
        
        await this.validarIdCentro(Number(data.idCentro));
        await this.validarTurnoValido(data);
        
        return TurnoRepository.crear(data);
    }

    static async actualizar(id, data){
        await this.validarIdTurno(id);

        this.validarTextoNoVacio("profesional", data.profesional);
        this.validarTextoNoVacio("especialidad", data.especialidad);
        this.validarFechaFutura("fecha", data.fecha);
        this.validarHora("hora", data.hora);
        this.validarConsultorio("consultorio", data.consultorio);

        this.validarEstado("estado", data.estado);

        await this.validarIdCentro(Number(data.idCentro));
        await this.validarTurnoValido(data, id);

        return TurnoRepository.actualizar(id, data);
    }

    static async eliminar(id){
        await this.validarIdTurno(id);

        return TurnoRepository.eliminar(id);
    }

    static async popular(data){
        let creados = 0;
        let duplicados = 0;

        for (let hora = 9; hora < 18; hora++){
            const horaStr = hora.toString().padStart(2, "0") + ":00";

            try{
                data.hora = horaStr;
                const turno = await this.crear(data);
                creados+= 1;
            }catch(error){
                if (error.status === 409){
                    duplicados+= 1;
                }else{
                    throw new HttpError(error.status, error.message)
                }
            }
        }

        return [creados, duplicados];
    }

    static async obtenerEspecialidades(){
        return TurnoRepository.obtenerEspecialidades();
    }

    static async obtenerUno(id){
        await this.validarIdTurno(id)

        return TurnoRepository.obtenerUno(id);
    }

    // Validaciones
    static validarTexto(campo, texto) {
        if (typeof texto !== "string"){
            console.error(`Error, el campo ${campo} no es string`);
            throw new HttpError(400, `El campo ${campo} tiene que ser string`)
        }
    }

    static validarEnteroPositivo(campo, valor) {
        if (!Number.isInteger(valor) || valor <= 0) {
            console.error(`Error, el campo ${campo} no es un entero positivo`);
            throw new HttpError(400, `El campo ${campo} debe ser un entero mayor que 0`);
        }
    }

    static validarEnteroNoNegativo(campo, valor) {
        if (!Number.isInteger(valor) || valor < 0) {
            console.error(`Error, el campo ${campo} es un entero negativo`);
            throw new HttpError(400, `El campo ${campo} debe ser un entero mayor o igual que 0`);
        }
    }

    static validarAnio(campo, valor) {
        const anioActual = new Date().getFullYear();
        if (!Number.isInteger(valor) || valor < 1900 || valor > anioActual) {
            console.error(`Error, el campo ${campo} no es un año válido`);
            throw new HttpError(400, `El campo ${campo} debe ser un año entre 1900 y ${anioActual}`);
        }
    }

    static validarFecha(campo, valor) {
        const fecha = new Date(valor);
        if (isNaN(fecha.getTime())) {
            console.error(`Error en campo "${campo}": fecha inválida.`);
            throw new HttpError(400, `El campo "${campo}" debe ser una fecha válida.`);
        }

        return fecha;
    }

    static validarFechaFutura(campo, valor) {
        const fecha = this.validarFecha(campo, valor);

        const fechaInput = fecha.toISOString().split('T')[0]; // YYYY-MM-DD
        const hoy = new Date().toISOString().split('T')[0];    // YYYY-MM-DD

        if (fechaInput < hoy) {
            console.error(`Error en campo "${campo}": la fecha no es futura.`);
            throw new HttpError(400, `El campo "${campo}" debe ser una fecha futura.`);
        }
    }

    static validarTextoNoVacio(campo, texto) {
        if (typeof texto !== "string" || texto.trim() === "") {
            console.error(`Error, el campo ${campo} es vacío o no es string`);
            throw new HttpError(400, `El campo ${campo} debe ser un texto no vacío`);
        }
    }

    static validarHora(campo, valor) {
        this.validarTextoNoVacio(campo, valor);

        const regex = /^([01]\d|2[0-3]):[0-5]\d$/;
        if (!regex.test(valor)) {
            console.error(`Error en campo "${campo}": hora inválida.`);
            throw new HttpError(400, `El campo "${campo}" debe tener un formato de hora válido (HH:MM, 24 hs).`);
        }
    }

    static validarConsultorio(campo, valor) {
        this.validarTextoNoVacio(campo, valor);

        const regex = /^Consultorio\s\d+$/;
        if (!regex.test(valor)) {
            console.error(`Error en campo "${campo}": formato inválido.`);
            throw new HttpError(400, `El campo "${campo}" debe tener el formato "Consultorio n", donde n es un número.`);
        }
    }

    static async validarTurnoValido(data, id = null){
        const turnos = await TurnoRepository.obtenerTodosSinPaginar();

        const existe = turnos.some(t => 
            t.profesional === data.profesional &&
            t.fecha === data.fecha &&
            t.hora === data.hora &&
            t.consultorio === data.consultorio &&
            t.id !== id
        )

        if (existe){
            console.error(`Ya existe un turno para el profesional ${data.profesional} en la fecha ${data.fecha} a las ${data.hora} en el ${data.consultorio}`);
            throw new HttpError(409, `Ya existe un turno para el profesional ${data.profesional} en la fecha ${data.fecha} a las ${data.hora} en el ${data.consultorio}`);
        }
    }

    static async validarIdCentro(id){
        const centros = await CentroRepository.obtenerTodosSinPaginar();

        const existe = centros.some(c => c.id === id);

        if (!existe){
            console.error(`No existe el Centro con id ${id}`);
            throw new HttpError(400, `El Centro con id ${id} no existe en la base de datos`);
        }
    }

    static async validarIdTurno(id){
        this.validarEnteroPositivo("idTurno", id);

        const turnos = await TurnoRepository.obtenerTodosSinPaginar();
        const existe = turnos.some(t => t.id === id);

        if (!existe){
            console.error(`No existe el turno con id ${id}`);
            throw new HttpError(400, `El turno con id ${id} no existe en la base de datos`);
        }
    }

    static validarUrl(campo, url) {
        try {
            new URL(url); // Intenta crear un objeto URL válido
        } catch (e) {
            console.error(`Error, el campo ${campo} no es una URL válida`);
            throw new HttpError(400, `El campo ${campo} debe contener una URL válida`);
        }
    }

    static validarEstado(campo, valor){
        this.validarTextoNoVacio(campo, valor);

        const estadosPermitidos = ["disponible", "cancelado", "reservado"];

        if (!estadosPermitidos.includes(valor)) {
            console.error(`Error, el estado '${valor}' no es válido`);
            throw new HttpError(400, `El estado debe ser uno de: ${estadosPermitidos.join(", ")}`);
        }
    }
}

export default TurnoService;
