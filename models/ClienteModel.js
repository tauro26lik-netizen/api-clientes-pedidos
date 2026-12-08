import { DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';

export const ClienteModel = sequelize.define('clientes', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: { notEmpty: { msg: 'El nombre es obligatorio' } }
    },
    correo: {
        type: DataTypes.STRING(120),
        allowNull: false,
        unique: true,
        validate: { isEmail: { msg: 'Correo no válido' } }
    },
    telefono: { type: DataTypes.STRING(20) }
}, { tableName: 'clientes', timestamps: false });
