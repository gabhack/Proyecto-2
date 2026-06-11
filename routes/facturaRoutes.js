const express = require("express");
const router = express.Router();
const {
  crearFactura,
  obtenerFacturas,
  obtenerFacturasDeUsuario,
} = require("../controllers/facturaController");

router.post("/", crearFactura);
router.get("/", obtenerFacturas);
router.get("/usuario/:userId", obtenerFacturasDeUsuario);

module.exports = router;
