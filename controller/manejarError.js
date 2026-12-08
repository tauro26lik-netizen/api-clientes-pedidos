export const manejarError = (res, e, msg) => {
    if (e.name === 'SequelizeValidationError')
        return res.status(400).json({ msg: e.errors.map(x => x.message) });
    if (e.name === 'SequelizeUniqueConstraintError')
        return res.status(409).json({ msg: 'Ya existe un cliente con ese correo' });
    return res.status(500).json({ msg, error: e.message });
};