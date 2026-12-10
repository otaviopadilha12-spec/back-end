const express = require('express');
const LivroRoutes = require('./LivroRoutes');

const app = express();
app.use(express.json());

app.use('/livros', LivroRoutes);

// Tratamento de rota não encontrada
app.use((req, res) => {
    res.status(404).json({ mensagem: "Rota não encontrada." });
});

module.exports = app;