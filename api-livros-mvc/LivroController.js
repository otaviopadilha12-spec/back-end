const LivroModel = require('./LivroModel');

class LivroController {

    static listar(req, res) {
        const livros = LivroModel.listarTodos();
        res.status(200).json(livros);
    }

    static buscarPorId(req, res) {
        const { id } = req.params;
        const livro = LivroModel.buscarPorId(id);

        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado." });
        }

        res.status(200).json(livro);
    }

    static criar(req, res) {
        const novoLivro = LivroModel.criar(req.body);
        res.status(201).json(novoLivro);
    }

    static atualizar(req, res) {
        const { id } = req.params;
        const livroAtualizado = LivroModel.atualizar(id, req.body);

        if (!livroAtualizado) {
            return res.status(404).json({ mensagem: "Livro não encontrado." });
        }

        res.status(200).json(livroAtualizado);
    }

    static deletar(req, res) {
        const { id } = req.params;
        const deletado = LivroModel.deletar(id);

        if (!deletado) {
            return res.status(404).json({ mensagem: "Livro não encontrado." });
        }

        res.status(204).send();
    }
}

module.exports = LivroController;