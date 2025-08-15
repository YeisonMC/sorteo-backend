const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    unique: true, // Evita que se guarden nombres repetidos
    trim: true,
  },
});

module.exports = mongoose.model("User", userSchema);
