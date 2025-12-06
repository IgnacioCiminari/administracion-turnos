import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import turnosServices from '../services/turnos.services.js';
import centrosServicies from '../services/centros.services.js';

export const Populares = () => {
    const navigate = useNavigate();
    const [centros, setCentros] = useState([]);

    const {
        register, 
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            idCentro: ""
        }
    });

    useEffect(() => {
        centrosServicies.obtenerCentros()
            .then((serverCentros) => {
                setCentros(serverCentros)
            }).catch(
                error => console.error(`Se produjo un error al cargar los centros: ${error.message}`)
            );
    }, []);

    const onSubmit = async (data) => {
        try{
            const success = await turnosServices.crearPopulares(data);
            toast.success(success);
            navigate("/turnos");
        }catch(error){
            toast.error(`${error} ❌`);
            console.error(error);
        }
    }
    

    return (
        <div className="container">
            <h3 className="mb-4">Nuevos Turnos</h3>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row">
                    <div className="col-md-7">
                        <div className="mb-4">
                            <label htmlFor="profesional" className="form-label">
                                Profesional:
                            </label>
                            <input 
                                className="form-control" 
                                {...register("profesional", { required: true })}
                                placeholder='Nombre del Profesional...'
                            />
                            {errors.profesional && (
                                <span className="text-danger">
                                    Este campo es obligatorio
                                </span>
                            )}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="fecha" className="form-label">
                                Fecha:
                            </label>
                            <input 
                                type="date" 
                                className="form-control"
                                min={new Date().toISOString().split("T")[0]} 
                                {...register("fecha", { required: true })}
                            />
                            {errors.fecha && (
                                <span className="text-danger">
                                    Este campo es obligatorio
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="col-md-5">
                        <div className="mb-4">
                            <label htmlFor="especialidad" className="form-label">
                                Especialidad:
                            </label>
                            <input 
                                className="form-control" 
                                {...register("especialidad", { required: true })}
                                placeholder='Ej: Cardiología, Pediatría, Dermatología'
                            />
                            {errors.especialidad && (
                                <span className="text-danger">
                                    Este campo es obligatorio
                                </span>
                            )}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="idCentro" className="form-label">
                                Centro:
                            </label>
                            <select 
                                className="form-select"
                                {...register("idCentro", { required: true })}
                            >
                                <option value="" disabled> Seleccionar Centro </option>
                                {centros.map((centro, index) => (
                                    <option key={index} value={centro.id}>{`${centro.nombre} - ${centro.direccion}`}</option>
                                ))}
                            </select>
                            {errors.idCentro && (
                                <span className="text-danger">
                                    Este campo es obligatorio
                                </span>
                            )}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="consultorio" className="form-label">
                                Consultorio:
                            </label>
                            <input 
                                className="form-control" 
                                {...register("consultorio", { 
                                    required: true,
                                    validate: (value) => /^Consultorio\s\d+$/.test(value)
                                 })}
                                placeholder="Ej: Consultorio 3"
                            />
                            {errors.consultorio && (
                                <span className="text-danger">
                                    { errors.consultorio.type === "required"
                                    ? "Este campo es obligatorio"
                                    : "Debe ingresar un consultorio en el formato 'Consultorio n'"}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 d-flex align-items-end justify-content-end">
                        <button 
                            type="button" 
                            className="btn btn-outline-secondary border mt-3"
                            onClick={() => navigate("/turnos")}
                        >
                            Cancelar
                        </button> 
                    </div>
                    <div className="col-md-6 d-flex align-items-end justify-content-start">
                        <button 
                            type="submit" 
                            className="btn btn-primary mt-3"
                        >
                            Agregar
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}
