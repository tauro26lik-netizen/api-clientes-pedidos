import { Router } from 'express';
import {
    crearPedido, listarPedidos, obtenerPedido, actualizarPedido, eliminarPedido
} from '../controller/PedidoController.js';

const router = Router();
router.post('/pedidos', crearPedido);
router.get('/pedidos', listarPedidos);
router.get('/pedidos/:id', obtenerPedido);
router.put('/pedidos/:id', actualizarPedido);
router.delete('/pedidos/:id', eliminarPedido);

export default router;