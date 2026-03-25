const mongoose = require('mongoose');

const estudianteSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es requerido'],
    minlength: [3, 'Mínimo 3 caracteres']
  },
  carnet: {
    type: String,
    required: [true, 'El carné es requerido'],
    unique: true
  },
  email: {
    type: String,
    required: [true, 'El email es requerido'],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, 'Email inválido']
  },
  carrera: {
    type: String,
    required: [true, 'La carrera es requerida']
  },
  semestre: {
    type: Number,
    required: [true, 'El semestre es requerido'],
    min: [1, 'Mínimo semestre 1'],
    max: [12, 'Máximo semestre 12']
  },
  estado: {
    type: String,
    enum: ['Activo', 'Inactivo'],
    default: 'Activo'
  }
}, { timestamps: true });

module.exports = mongoose.model('Estudiante', estudianteSchema);
