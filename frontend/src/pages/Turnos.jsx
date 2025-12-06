import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import { Tooltip } from 'bootstrap';
import turnosServices from '../services/turnos.services.js';
import centrosServicies from '../services/centros.services.js';
import '@fortawesome/fontawesome-free/css/all.min.css';

export const Turnos = () => {
    const [turnos, setTurnos] = useState([]);
    const [centros, setCentros] = useState([]);
    const [especialidades, setEspecialidades] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
        tooltipTriggerList.forEach(el => new Tooltip(el));
    }, [turnos]);

    const {
        register,
        handleSubmit,
        reset
    } = useForm({
        defaultValues: {
            texto: "",
            especialidad: "",
            fechaEspecifica: "",
            idCentro: ""
        }
    });

    useEffect(() => {
        turnosServices.obtenerProximosTurnos()
            .then((serverTurnos) => {
                setTurnos(serverTurnos);
            }).catch(
                error => console.error(`Se produjo un error al cargar los turnos con filtros: ${error.message}`)
            );
    }, []);

    useEffect(() => {
        centrosServicies.obtenerCentros()
            .then((serverCentros) => {
                setCentros(serverCentros)
            }).catch(
                error => console.error(`Se produjo un error al cargar los centros: ${error.message}`)
            )
    }, []);

    useEffect(() => {
        turnosServices.obtenerEspecialidades()
            .then((serverEspecialidades) => {
                setEspecialidades(serverEspecialidades);
            }).catch(
                error => console.error(`Se produjo un error al cargar las especialidades: ${error.message}`)
            );
    }, []);

    const onSubmit = async (data) => {
        turnosServices.obtenerTurnosConFiltros(data)
            .then((serverTurnos) => {
                setTurnos(serverTurnos);
            }).catch(
                error => console.error(`Se produjo un error al cargar los turnos con filtros: ${error.message}`)
            );
    }

    const handleDelete = async (id) => {
        try{
            await turnosServices.eliminarTurno(id)
            const turnosFiltrados = turnos.filter(t => t.id !== id);
            setTurnos(turnosFiltrados);
            toast.success("Turno eliminado con éxito ✅")
        }catch(error){
            toast.error(`${error} ❌`);
            console.error(error);
        }
    }

    return (
        <main className="container my-5">
            <div className="row">
                <div className="col-md-8 d-flex align-items-end justify-content-center">
                    <h2 className="mb-4">Lista de Turnos</h2>
                </div>
                <div className="col-md-3">
                    <button 
                        type="button" 
                        className="btn btn-primary w-100"
                        onClick={() => navigate("/turno-nuevo/"/*, {state: { modificacion: false }}*/)}
                    >
                        Nuevo Turno
                    </button>
                </div>
            </div>

            {/* Formulario */}
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row align-items-end justify-content-center">
                    <div className="col-md-2">
                        <label htmlFor="texto" className="form-label">
                            Texto:
                        </label>
                        <input 
                            className="form-control" 
                            {...register("texto")}
                            placeholder='Nombre del Profesional...'
                        />
                    </div>

                    <div className="col-md-2">
                        <label htmlFor="especialidad" className="form-label">
                            Especialidad:
                        </label>
                        <select 
                            className="form-select"
                            {...register("especialidad")}
                        >
                            <option value=""> Todas </option>
                            {especialidades.map((especialidad, index) => (
                                <option key={index} value={especialidad.especialidad}>{especialidad.especialidad}</option>
                            ))}
                        </select>
                    </div>

                    <div className="col-md-2">
                        <div className=" mt-4">
                            <label htmlFor="fechaEspecifica" className="form-label">
                                Fecha Especifica:
                            </label>
                            <input 
                                type="date" 
                                className="form-control"
                                min={new Date().toISOString().split("T")[0]} 
                                {...register("fechaEspecifica")}
                            />
                        </div>
                    </div>

                    <div className="col-md-1">
                        <label htmlFor="idCentro" className="form-label">
                            Centro:
                        </label>
                        <select 
                            className="form-select"
                            {...register("idCentro")}
                        >
                            <option value=""> Todos </option>
                            {centros.map((centro, index) => (
                                <option key={index} value={centro.id}>{`${centro.nombre} - ${centro.direccion}`}</option>
                            ))}
                        </select>
                    </div>

                    <div className="col-md-2">
                        <label htmlFor="estado" className="form-label">
                            Estado:
                        </label>
                        <select 
                            className="form-select"
                            {...register("estado")}
                        >
                            <option value=""> Todos </option>
                            <option value="disponible"> Disponible </option>
                            <option value="cancelado"> Cancelado </option>
                            <option value="reservado"> Reservado </option>
                        </select>
                    </div>

                    <div className="col-md-2 d-flex align-items-end justify-content-end">
                        <button 
                            type="submit" 
                            className="btn btn-primary w-100"
                        >
                            Filtrar
                        </button>
                    </div>

                    <div className="col-md-1 d-flex align-items-end justify-content-end">
                        <button 
                            type="button" 
                            className="btn btn-outline-secondary w-100"
                            onClick={() => reset()}
                        >
                            Limpiar
                        </button>
                    </div>
                </div>
            </form>

            {/* Tabla */}
            {turnos.length > 0 ? (<div className="d-flex justify-content-center">
                <div className="table-responsive" style={{ maxWidth: "90vw", overflowX: "auto" }}>
                    <table className="table table-bordered table-striped w-auto mt-3">
                        <thead className="table-primary">
                            <tr>
                                <th scope="col">Profesional</th>
                                <th scope="col">Especialidad</th>
                                <th scope="col">Fecha</th>
                                <th scope="col">Hora</th>
                                <th scope="col">Consultorio</th>
                                <th scope="col">Centro</th>
                                <th scope="col">Estado</th>
                                <th scope="col" className='text-nowrap'>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {turnos.map((turno, index) => (
                                <tr key={index}>
                                    <td>{turno.profesional}</td>
                                    <td>{turno.especialidad}</td>
                                    <td>{turno.fecha}</td>
                                    <td>{turno.hora}</td>
                                    <td>{turno.consultorio}</td>
                                    <td>{`${turno.centro.nombre} - ${turno.centro.direccion}`}</td>
                                    <td>
                                        {turno.estado === "disponible" && (
                                            <span className="text-success">
                                            <i className="fas fa-check-circle me-1"></i> Disponible
                                            </span>
                                        )}
                                        {turno.estado === "cancelado" && (
                                            <span className="text-danger">
                                            <i className="fas fa-times-circle me-1"></i> Cancelado
                                            </span>
                                        )}
                                        {turno.estado === "reservado" && (
                                            <span className="text-warning">
                                            <i className="fas fa-clock me-1"></i> Reservado
                                            </span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="d-flex justify-content-center gap-2">
                                            <button
                                                className="btn btn-outline-primary btn-sm rounded-4"
                                                onClick={() => navigate(`/turno-modificar/${turno.id}`)}
                                            >
                                                <i className="bi bi-pencil"></i> 
                                            </button>
                                            <button
                                                className="btn btn-outline-info btn-sm rounded-4"
                                                onClick={() => navigate(`/turno-nuevo/${turno.id}`)}
                                            >
                                                <i className="bi bi-files"></i>
                                            </button>
                                            <button
                                                className="btn btn-outline-danger btn-sm rounded-4"
                                                onClick={() => handleDelete(turno.id)}
                                            >
                                                <i className="bi bi-trash3"></i> 
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>) : (
                <div className="container mt-4">
                    <div className="alert alert-info text-center p-4 shadow-sm rounded-4">
                        <i className="bi bi-info-circle fs-3 mb-3 d-block text-primary"></i>
                        <h4 className="alert-heading">Sin Turnos</h4>
                        <p className="mb-0">
                            No hay turnos que coincidan con los filtros.
                        </p>
                    </div>
                </div>
            )}
        </main>
    )
}
