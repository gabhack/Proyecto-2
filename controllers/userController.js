const User = require("../models/User");

exports.crearUsuario = async (req, res) => {
  try {
    const { nombre, email, edad, rol, activo } = req.body;

    const nuevoUsuario = new User({
      nombre,
      email,
      edad,
      rol,
      activo,
    });

    const usuarioGuardado = await nuevoUsuario.save();
    res.status(201).json({
      exitoso: true,
      mensaje: "Usuario creado exitosamente",
      usuario: usuarioGuardado,
    });
  } catch (error) {
    res.status(400).json({
      exitoso: false,
      mensaje: "Error al crear el usuario",
      error: error.message,
    });
  }
};
