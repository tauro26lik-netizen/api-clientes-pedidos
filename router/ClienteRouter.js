import { Router } from 'express';
import {
    crearCliente, listarClientes, obtenerCliente, actualizarCliente, eliminarCliente
} from '../controller/ClienteController.js';

const router = Router();
router.post('/clientes', crearCliente);
router.get('/clientes', listarClientes);
router.get('/clientes/:id', obtenerCliente);
router.put('/clientes/:id', actualizarCliente);
router.delete('/clientes/:id', eliminarCliente);

export default router;