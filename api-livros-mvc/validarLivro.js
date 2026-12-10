const validarLivro = (req, res, next) => {
    const { titulo, autor, ano, genero } = req.body;
    const erros = [];

    if (!titulo || titulo.trim() === '') erros.push("O título é obrigatório.");
    if (!autor || autor.trim() === '') erros.push("O autor é obrigatório.");
    if (!genero || genero.trim() === '') erros.push("O gênero é obrigatório.");

    if (ano === undefined || ano === null || ano === '') {
        erros.push("O ano é obrigatório.");
    } else if (isNaN(ano)) {
        erros.push("O ano deve ser um número válido.");
    }

    if (erros.length > 0) {
        return res.status(400).json({
            mensagem: "Erro de validação nos dados enviados.",
            erros: erros
        });
    }

    next();
};

module.exports = validarLivro;