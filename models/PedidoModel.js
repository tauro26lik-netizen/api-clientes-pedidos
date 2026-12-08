import { DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';

export const PedidoModel = sequelize.define('pedidos', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    fecha: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: { min: { args: [0], msg: 'El total no puede ser negativo' } }
    },
    estado: {
        type: DataTypes.ENUM('pendiente', 'enviado', 'entregado', 'cancelado'),
        defaultValue: 'pendiente'
    },
    clienteId: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'pedidos', timestamps: false });