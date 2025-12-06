import express from 'express';
import TurnoService from '../services/TurnoService.js';

const router = express.Router();

router.get("/filtrar", async (req, res) => {
    try{
        const turnos = await TurnoService.obtenerConFiltros(req.query);
        res.status(200).json(turnos);
    }catch(error){
        console.error("Error recuperando los turnos con Filtros");
        const status = error.status || 500;
        res.status(status).json({ error: error.message || "Error interno del servidor" });
    }
});

router.get("/proximos", async (req, res) => {
    try{
        const turnos = await TurnoService.obtenerProximos();
        res.status(200).json(turnos);
    }catch(error){
        console.error("Error al recuperar los Próximos Turnos.");
        const status = error.status || 500;
        res.status(status).json({ error: error.message || "Error interno del servidor" });
    }
})

router.get("/especialidades", async (req, res) => {
    try{
        const especialidades = await TurnoService.obtenerEspecialidades();
        res.status(200).json(especialidades);
    }catch(error){
        console.error("Error recuperando las especialidades");
        const status = error.status || 500;
        res.status(status).json({ error: error.message || "Error interno del servidor"});
    }
})

router.get("/:id", async (req, res) => {
    try{
        const turno = await TurnoService.obtenerUno(Number(req.params.id));
        res.status(200).json(turno);
    }catch(error){
        console.error(`Error recuperando el turno`);
        const status = error.status || 500;
        res.status(status).json({ error: error.message || "Error interno del servidor"});
    }
})

router.post("/", async (req, res) => {
    try{
        const turno = await TurnoService.crear(req.body);
        res.status(201).json(turno);
    }catch(error){
        console.error("Error creando el nuevo Turno")
        const status = error.status || 500;
        res.status(status).json({ error: error.message || "Error interno del servidor" });
    }
});

router.put("/:id", async (req, res) => {
    try{
        const turno = await TurnoService.actualizar(Number(req.params.id), req.body);
        res.status(200).json(turno);
    }catch(error){
        console.error("Error actualizando el Turno")
        const status = error.status || 500;
        res.status(status).json({ error: error.message || "Error interno del servidor" });
    }
});

router.delete("/:id", async (req, res) => {
    try{
        const turno = await TurnoService.eliminar(Number(req.params.id));
        res.status(200).json(turno);
    }catch(error){
        console.error("Error eliminando el Turno")
        const status = error.status || 500;
        res.status(status).json({ error: error.message || "Error interno del servidor" });
    }
});

router.post("/populares", async (req, res) => {
    try{
        const estados = await TurnoService.popular(req.body);
        res.status(201).json({ success: `Correctos: ${estados[0]} - Duplicados: ${estados[1]}` })
    }catch(error){
        console.error("Error populando los Turnos");
        const status = error.status || 500;
        res.status(status).json({ error: error.message || "Error interno del servidor" });
    }
});

export default router;
