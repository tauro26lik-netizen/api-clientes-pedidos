import { ClienteModel } from '../models/ClienteModel.js';
import { PedidoModel } from '../models/PedidoModel.js';
import { manejarError } from './manejarError.js';

export const crearCliente = async (req, res) => {
    try {
        const cliente = await ClienteModel.create(req.body);
        res.status(201).json(cliente);
    } catch (e) { manejarError(res, e, 'Error al crear el cliente'); }
};

export const listarClientes = async (req, res) => {
    try {
        const clientes = await ClienteModel.findAll({ include: [{ model: PedidoModel, as: 'pedidos' }] });
        res.status(200).json(clientes);
    } catch (e) { manejarError(res, e, 'Error al consultar clientes'); }
};

export const obtenerCliente = async (req, res) => {
    try {
        const cliente = await ClienteModel.findByPk(req.params.id, { include: [{ model: PedidoModel, as: 'pedidos' }] });
        if (!cliente) return res.status(404).json({ msg: 'Cliente no encontrado' });
        res.status(200).json(cliente);
    } catch (e) { manejarError(res, e, 'Error al consultar el cliente'); }
};

export const actualizarCliente = async (req, res) => {
    try {
        const cliente = await ClienteModel.findByPk(req.params.id);
        if (!cliente) return res.status(404).json({ msg: 'Cliente no encontrado' });
        await cliente.update(req.body);
        res.status(200).json(cliente);
    } catch (e) { manejarError(res, e, 'Error al actualizar el cliente'); }
};

export const eliminarCliente = async (req, res) => {
    try {
        const cliente = await ClienteModel.findByPk(req.params.id);
        if (!cliente) return res.status(404).json({ msg: 'Cliente no encontrado' });
        const cantidad = await PedidoModel.count({ where: { clienteId: cliente.id } });
        if (cantidad > 0)
            return res.status(400).json({ msg: 'No se puede eliminar: el cliente tiene pedidos' });
        await cliente.destroy();
        res.status(200).json({ msg: 'Cliente eliminado' });
    } catch (e) { manejarError(res, e, 'Error al eliminar el cliente'); }
};