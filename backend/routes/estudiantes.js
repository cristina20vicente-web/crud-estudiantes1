const express = require('express');
const router = express.Router();
const Estudiante = require('../models/Estudiante');
router.get('/', async (req, res) => {
  try {
    const { search = '', page = 1, limit = 5 } = req.query;
    const skip = (page - 1) * limit;
    const filtro = search ? { $or: [{ nombre: { $regex: search, $options: 'i' } }, { carnet: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }] } : {};
    const total = await Estudiante.countDocuments(filtro);
    const estudiantes = await Estudiante.find(filtro).skip(Number(skip)).limit(Number(limit));
    res.json({ estudiantes, total, page: Number(page), limit: Number(limit) });
  } catch (err) { res.status(500).json({ error: err.message }); }
});
router.get('/:id', async (req, res) => {
  try {
    const estudiante = await Estudiante.findById(req.params.id);
    if (!estudiante) return res.status(404).json({ error: 'No encontrado' });
    res.json(estudiante);
  } catch (err) { res.status(500).json({ error: err.message }); }
});
router.post('/', async (req, res) => {
  try {
    const estudiante = new Estudiante(req.body);
    await estudiante.save();
    res.status(201).json(estudiante);
  } catch (err) { res.status(400).json({ error: err.message }); }
});
router.put('/:id', async (req, res) => {
  try {
    const estudiante = await Estudiante.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!estudiante) return res.status(404).json({ error: 'No encontrado' });
    res.json(estudiante);
  } catch (err) { res.status(400).json({ error: err.message }); }
});
router.delete('/:id', async (req, res) => {
  try {
    const estudiante = await Estudiante.findByIdAndDelete(req.params.id);
    if (!estudiante) return res.status(404).json({ error: 'No encontrado' });
    res.json({ mensaje: 'Estudiante eliminado' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});
module.exports = router;
