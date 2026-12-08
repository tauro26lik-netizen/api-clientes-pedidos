import express from 'express';
import cors from "cors";
import { PORT } from './config/config.js';
import { sequelize } from "./db/conexion.js";

import { ClienteModel } from './models/ClienteModel.js';
import { PedidoModel } from './models/PedidoModel.js';
import './models/relaciones.js';
import clienteRouter from './router/ClienteRouter.js';
import pedidoRouter from './router/PedidoRouter.js';

const _PORT = PORT || 3000;
const app = express();
app.use(express.json());
app.use(cors());

app.use('/api', clienteRouter);
app.use('/api', pedidoRouter);

const main = async () => {
    try {
        await sequelize.authenticate();
        console.log('Base de datos conectada.');
        await sequelize.sync({ alter: false })
        app.listen(_PORT, () => {
            console.log(`Servidor corriendo en el puerto => ${_PORT}`);
        });
    } catch (error) {
        console.log(`Error ${error}`);
    }
}
main();