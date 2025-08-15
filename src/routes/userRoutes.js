const express = require("express");
const {
  getUsers,
  addUser,
  deleteAllUsers,
} = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);
router.post("/", addUser);
router.delete("/", deleteAllUsers);

module.exports = router;
