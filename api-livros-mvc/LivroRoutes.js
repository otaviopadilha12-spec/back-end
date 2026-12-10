const express = require('express');
const router = express.Router();
const LivroController = require('./LivroController');
const validarLivro = require('./validarLivro');

router.get('/', LivroController.listar);
router.get('/:id', LivroController.buscarPorId);
router.post('/', validarLivro, LivroController.criar);
router.put('/:id', validarLivro, LivroController.atualizar);
router.delete('/:id', LivroController.deletar);

module.exports = router;