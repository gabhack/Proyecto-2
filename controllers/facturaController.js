const Factura = require("../models/Factura");
const Item = require("../models/Item");

exports.crearFactura = async (req, res) => {
  try {
    const { usuario, items } = req.body;
    // items viene como: [{ item: "idDelItem", cantidad: 2 }, ...]

    // Buscar los items para calcular el total
    const itemIds = items.map((i) => i.item);
    const itemsDB = await Item.find({ _id: { $in: itemIds } });

    // Calcular total
    let total = 0;
    for (const lineaFactura of items) {
      const itemEncontrado = itemsDB.find(
        (i) => i._id.toString() === lineaFactura.item,
      );
      if (itemEncontrado) {
        total += itemEncontrado.precio * lineaFactura.cantidad;
      }
    }

    const nuevaFactura = new Factura({ usuario, items, total });
    const facturaGuardada = await nuevaFactura.save();

    res.status(201).json({
      exitoso: true,
      mensaje: "Factura creada exitosamente",
      factura: facturaGuardada,
    });
  } catch (error) {
    res.status(400).json({
      exitoso: false,
      mensaje: "Error al crear la factura",
      error: error.message,
    });
  }
};

exports.obtenerFacturas = async (req, res) => {
  try {
    // populate() resuelve las referencias y trae los datos completos
    const facturas = await Factura.find()
      .populate("usuario", "nombre email")
      .populate("items.item", "nombre precio");

    res.json({ exitoso: true, facturas });
  } catch (error) {
    res.status(500).json({
      exitoso: false,
      mensaje: "Error al obtener facturas",
      error: error.message,
    });
  }
};

exports.obtenerFacturasDeUsuario = async (req, res) => {
  try {
    const facturas = await Factura.find({ usuario: req.params.userId })
      .populate("usuario", "nombre email")
      .populate("items.item", "nombre precio");

    res.json({ exitoso: true, facturas });
  } catch (error) {
    res.status(500).json({
      exitoso: false,
      mensaje: "Error al obtener facturas del usuario",
      error: error.message,
    });
  }
};
