import { ClienteModel } from '../models/ClienteModel.js';
import { PedidoModel } from '../models/PedidoModel.js';
import { manejarError } from './manejarError.js';

export const crearPedido = async (req, res) => {
    try {
        const { total, estado, clienteId } = req.body;
        if (total === undefined || !clienteId)
            return res.status(400).json({ msg: 'total y clienteId son obligatorios' });
        const cliente = await ClienteModel.findByPk(clienteId);
        if (!cliente) return res.status(404).json({ msg: 'El cliente no existe' });
        const pedido = await PedidoModel.create({ total, estado, clienteId });
        res.status(201).json(pedido);
    } catch (e) { manejarError(res, e, 'Error al crear el pedido'); }
};

export const listarPedidos = async (req, res) => {
    try {
        const pedidos = await PedidoModel.findAll({ include: [{ model: ClienteModel, as: 'cliente' }] });
        res.status(200).json(pedidos);
    } catch (e) { manejarError(res, e, 'Error al consultar pedidos'); }
};

export const obtenerPedido = async (req, res) => {
    try {
        const pedido = await PedidoModel.findByPk(req.params.id, { include: [{ model: ClienteModel, as: 'cliente' }] });
        if (!pedido) return res.status(404).json({ msg: 'Pedido no encontrado' });
        res.status(200).json(pedido);
    } catch (e) { manejarError(res, e, 'Error al consultar el pedido'); }
};

export const actualizarPedido = async (req, res) => {
    try {
        const pedido = await PedidoModel.findByPk(req.params.id);
        if (!pedido) return res.status(404).json({ msg: 'Pedido no encontrado' });
        if (req.body.clienteId && !(await ClienteModel.findByPk(req.body.clienteId)))
            return res.status(404).json({ msg: 'El cliente no existe' });
        await pedido.update(req.body);
        res.status(200).json(pedido);
    } catch (e) { manejarError(res, e, 'Error al actualizar el pedido'); }
};

export const eliminarPedido = async (req, res) => {
    try {
        const pedido = await PedidoModel.findByPk(req.params.id);
        if (!pedido) return res.status(404).json({ msg: 'Pedido no encontrado' });
        await pedido.destroy();
        res.status(200).json({ msg: 'Pedido eliminado' });
    } catch (e) { manejarError(res, e, 'Error al eliminar el pedido'); }
};