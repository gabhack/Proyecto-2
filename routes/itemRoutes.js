const express = require("express");
const router = express.Router();
const { crearItem, obtenerItems } = require("../controllers/itemController");

router.post("/", crearItem);
router.get("/", obtenerItems);

module.exports = router;
