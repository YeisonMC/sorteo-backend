const User = require("../models/User");

const getUsers = async (req, res) => {
  try {
    let users = await User.find({}, "nombre"); // Solo devolver campo 'nombre'

    // Validación extra: eliminar duplicados si los hubiera
    let nombresUnicos = [...new Set(users.map((u) => u.nombre))];

    res.json(nombresUnicos);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

const addUser = async (req, res) => {
  try {
    const { nombre } = req.body;

    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ error: "El nombre es obligatorio" });
    }

    // Verificar si ya existe
    const existe = await User.findOne({ nombre: nombre.trim() });
    if (existe) {
      return res.status(400).json({ error: "El nombre ya existe" });
    }

    const nuevoUsuario = new User({ nombre: nombre.trim() });
    await nuevoUsuario.save();

    res.status(201).json({ mensaje: "Usuario agregado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al agregar usuario" });
  }
};

const deleteAllUsers = async (req, res) => {
  try {
    await User.deleteMany({}); // Borra todo sin filtro
    res.json({ mensaje: "Todos los usuarios han sido eliminados" });
  } catch (err) {
    res.status(500).json({ error: "Error al borrar usuarios" });
  }
};

module.exports = { getUsers, addUser, deleteAllUsers };
