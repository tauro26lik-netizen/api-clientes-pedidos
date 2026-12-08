# API REST de Clientes y Pedidos

API REST desarrollada con Node.js, Express y Sequelize para gestionar clientes y sus pedidos (relación uno a muchos). Proyecto desarrollado a partir del repositorio base [apiBaseWithNode](https://github.com/thomasklz/apiBaseWithNode).

## Tecnologías
- Node.js
- Express
- Sequelize (v6)
- MySQL / MariaDB (mysql2)

## Modelo de datos
Un cliente puede tener muchos pedidos; cada pedido pertenece a un cliente.

**clientes**
| Campo | Tipo | Detalle |
|---|---|---|
| id | INTEGER | Clave primaria, autoincremental |
| nombre | STRING(100) | Obligatorio |
| correo | STRING(120) | Obligatorio, único, formato de correo válido |
| telefono | STRING(20) | Opcional |

**pedidos**
| Campo | Tipo | Detalle |
|---|---|---|
| id | INTEGER | Clave primaria, autoincremental |
| fecha | DATE | Por defecto, la fecha actual |
| total | DECIMAL(10,2) | Obligatorio, no puede ser negativo |
| estado | ENUM | pendiente, enviado, entregado, cancelado (por defecto: pendiente) |
| clienteId | INTEGER | Clave foránea hacia clientes.id |

Asociaciones (Sequelize):
```js
ClienteModel.hasMany(PedidoModel, { foreignKey: 'clienteId', as: 'pedidos' });
PedidoModel.belongsTo(ClienteModel, { foreignKey: 'clienteId', as: 'cliente' });
```

## Instalación
1. Clonar el repositorio e instalar dependencias:
   ```bash
   npm install
   ```
2. Crear una base de datos vacía llamada `clientes_pedidos`.
3. Copiar `.env.example` a `.env` y completar los valores (usuario, contraseña, puerto, etc.).
4. Iniciar el servidor:
   ```bash
   npm start
   ```
   Las tablas se crean automáticamente con `sequelize.sync()`.

El servidor corre por defecto en `http://localhost:3000`.

## Endpoints

### Clientes
| Método | Ruta | Descripción | Respuestas |
|---|---|---|---|
| POST | /api/clientes | Crear un cliente | 201, 400, 409 |
| GET | /api/clientes | Listar clientes con sus pedidos | 200 |
| GET | /api/clientes/:id | Obtener un cliente con sus pedidos | 200, 404 |
| PUT | /api/clientes/:id | Actualizar un cliente | 200, 400, 404, 409 |
| DELETE | /api/clientes/:id | Eliminar un cliente (si no tiene pedidos) | 200, 400, 404 |

Ejemplo de body (POST):
```json
{ "nombre": "Hugo", "correo": "hugo@mail.com", "telefono": "0991234567" }
```

### Pedidos
| Método | Ruta | Descripción | Respuestas |
|---|---|---|---|
| POST | /api/pedidos | Crear un pedido | 201, 400, 404 |
| GET | /api/pedidos | Listar pedidos con su cliente | 200 |
| GET | /api/pedidos/:id | Obtener un pedido con su cliente | 200, 404 |
| PUT | /api/pedidos/:id | Actualizar un pedido | 200, 400, 404 |
| DELETE | /api/pedidos/:id | Eliminar un pedido | 200, 404 |

Ejemplo de body (POST):
```json
{ "total": 25.50, "clienteId": 1 }
```

## Validaciones y manejo de errores
- 400: datos faltantes o inválidos (correo no válido, total negativo, cliente con pedidos al eliminar).
- 404: cliente o pedido no encontrado.
- 409: ya existe un cliente con ese correo.
- 500: error interno del servidor.

## Estructura del proyecto
```
config/       Variables de entorno
controller/   Lógica de cada operación
db/           Conexión a la base de datos (Sequelize)
middleware/   Middleware de autenticación (de la base)
models/       Modelos y relaciones
router/       Rutas de la API
index.js      Punto de entrada
```

## Pruebas
Los endpoints se verificaron con Thunder Client.