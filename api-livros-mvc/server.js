const app = require('./app');
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 API de Livros (Monolito sem pastas) rodando em http://localhost:${PORT}/livros`);
});