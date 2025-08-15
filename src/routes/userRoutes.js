const express = require("express");
const {
  getUsers,
  addUser,
  deleteAllUsers,
  updateUser,
  cerrarSorteo,
  abrirSorteo,
} = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);
router.post("/abrir", abrirSorteo);
router.post("/cerrar", cerrarSorteo);
router.post("/", addUser);
router.delete("/", deleteAllUsers);
router.put("/:id", updateUser);

module.exports = router;
