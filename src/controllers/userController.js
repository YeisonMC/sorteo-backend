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

// ! Para aceptar solo los nombres cuando el sorteo este abierto
let sorteoAbierto = false;

const abrirSorteo = (req, res) => {
  sorteoAbierto = true;
  res.json({ mensaje: "Sorteo abierto" });
};

const cerrarSorteo = (req, res) => {
  sorteoAbierto = false;
  res.json({ mensaje: "Sorteo cerrado" });
};

const addUser = async (req, res) => {
  try {
    if (!sorteoAbierto) {
      return res.status(403).json({ error: "El sorteo está cerrado" });
    }

    const { nombre } = req.body;
    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ error: "El nombre es obligatorio" });
    }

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

const updateUser = async (req, res) => {
  try {
    const { id } = req.params; // _id desde la URL
    const { nombre } = req.body; // nuevo nombre

    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ message: "El nombre es requerido" });
    }

    // Validar que no exista otro usuario con el mismo nombre
    const existingUser = await User.findOne({
      nombre: nombre.trim(),
      _id: { $ne: id },
    });
    if (existingUser) {
      return res.status(400).json({ message: "Ese nombre ya existe" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { nombre: nombre.trim() },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUsers,
  addUser,
  abrirSorteo,
  cerrarSorteo,
  deleteAllUsers,
  updateUser,
};
