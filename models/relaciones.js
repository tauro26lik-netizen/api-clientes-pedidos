import { ClienteModel } from './ClienteModel.js';
import { PedidoModel } from './PedidoModel.js';

ClienteModel.hasMany(PedidoModel, { foreignKey: 'clienteId', as: 'pedidos' });
PedidoModel.belongsTo(ClienteModel, { foreignKey: 'clienteId', as: 'cliente' });