const Item = require("../models/Item");

exports.crearItem = async (req, res) => {
  try {
    const { nombre, precio } = req.body;
    const nuevoItem = new Item({ nombre, precio });
    const itemGuardado = await nuevoItem.save();

    res.status(201).json({
      exitoso: true,
      mensaje: "Item creado exitosamente",
      item: itemGuardado,
    });
  } catch (error) {
    res.status(400).json({
      exitoso: false,
      mensaje: "Error al crear el item",
      error: error.message,
    });
  }
};

exports.obtenerItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json({ exitoso: true, items });
  } catch (error) {
    res.status(500).json({
      exitoso: false,
      mensaje: "Error al obtener items",
      error: error.message,
    });
  }
};
