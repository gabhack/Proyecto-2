const mongoose = require("mongoose");

const facturaSchema = new mongoose.Schema(
  {
    // Relación UNO A MUCHOS: un usuario tiene muchas facturas
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "El usuario es obligatorio"],
    },

    // Relación MUCHOS A MUCHOS: una factura tiene muchos items,
    // y un item puede estar en muchas facturas.
    // Este array actúa como "tabla asociativa" con datos extra (cantidad)
    items: [
      {
        item: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Item",
          required: true,
        },
        cantidad: {
          type: Number,
          required: true,
          min: [1, "La cantidad mínima es 1"],
          default: 1,
        },
      },
    ],

    total: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const Factura = mongoose.model("Factura", facturaSchema);

module.exports = Factura;
