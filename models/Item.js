const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre del item es obligatorio"],
      trim: true,
    },

    precio: {
      type: Number,
      required: [true, "El precio del item es obligatorio"],
      min: [0, "El precio no puede ser negativo"],
    },
  },
  {
    timestamps: true,
  },
);

const Item = mongoose.model("Item", itemSchema);

module.exports = Item;
