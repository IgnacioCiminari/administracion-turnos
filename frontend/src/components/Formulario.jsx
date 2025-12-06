import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import centrosServicies from '../services/centros.services.js';

export const Formulario = ({ onSubmit, onCancel, turno, tituloBoton }) => {
    const [centros, setCentros] = useState([]);

    const {
        register, 
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    useEffect(() => {
        centrosServicies.obtenerCentros()
            .then((serverCentros) => {
                setCentros(serverCentros)
            }).catch(
                error => console.error(`Se produjo un error al cargar los centros: ${error.message}`)
            );
    }, []);

    useEffect(() => {
        const defaultValues = Object.keys(turno).length > 1 
            ? turno
            : { idCentro: "", estado: "" }

        if (centros.length > 0) {
            reset(defaultValues); 
        }
    }, [centros, turno, reset]);


  return (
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

                <div className="row">
                    <div className="col-md-7 mb-4">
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

                    <div className="col-md-5 mb-4">
                        <label htmlFor="hora" className="form-label">
                            Hora:
                        </label>
                        <input 
                            type="time" 
                            className="form-control" 
                            step={900}
                            {...register("hora", { required: true })}
                            placeholder="Ej: 09:00"
                        />
                        {errors.hora && (
                            <span className="text-danger">
                                Este campo es obligatorio
                            </span>
                        )}
                    </div>
                </div>

                <div className="row">
                    <div className="mb-4">
                        <label htmlFor="estado" className="form-label">
                            Estado:
                        </label>
                        <select 
                            className="form-select"
                            {...register("estado", { required: true })}
                        >
                            <option value="" disabled> Todos </option>
                            <option value="disponible"> Disponible </option>
                            <option value="cancelado"> Cancelado </option>
                            <option value="reservado"> Reservado </option>
                        </select>
                        {errors.estado && (
                            <span className="text-danger">
                                Este campo es obligatorio
                            </span>
                        )}
                    </div>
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
                    onClick={onCancel}
                >
                    Cancelar
                </button> 
            </div>
            <div className="col-md-6 d-flex align-items-end justify-content-start">
                <button 
                    type="submit" 
                    className="btn btn-primary mt-3"
                >
                    {tituloBoton}
                </button>
            </div>
        </div>
    </form>
  )
}
