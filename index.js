require("dotenv").config();
const express = require("express");
const conectarDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const itemRoutes = require("./routes/itemRoutes");
const facturaRoutes = require("./routes/facturaRoutes");


const app = express();

// Conectar a MongoDB
conectarDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Registrar rutas
app.use("/api/users", userRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/facturas", facturaRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ mensaje: "¡API funcionando!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

module.exports = app;
