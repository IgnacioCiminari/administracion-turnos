import express from 'express';
import CentroService from '../services/CentroService.js';

const router = express.Router();

router.get("/", async (req, res) => {
    try{
        const centros = await CentroService.obtenerTodosSinPaginar()
        res.status(200).json(centros);
    }catch(error){
        console.error("Error obteniendo los centros");
        const status = error.status || 500;
        return res.status(status).json({ error: error.message || "Error interno del servidor"});
    }
})

export default router;
