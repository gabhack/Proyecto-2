const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre del usuario es obligatorio"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "El email del usuario es obligatorio"],
      unique: true,
      trim: true,
    },

    edad: {
      type: Number,
      min: [0, "La edad del usuario no puede ser negativa"],
    },

    rol: {
      type: String,
      enum: ["Admin", "Usuario", "Invitado"],
      default: "Usuario",
    },

    activo: {
      type: Boolean,
      default: true,
    },
  },

  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

module.exports = User;