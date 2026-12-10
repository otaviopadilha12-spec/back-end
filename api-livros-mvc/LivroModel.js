// Simulando o Banco de Dados em memória
let livros = [
    { id: 1, titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, genero: "Romance" },
    { id: 2, titulo: "O Hobbit", autor: "J.R.R. Tolkien", ano: 1937, genero: "Fantasia" }
];
let proximoId = 3;

class LivroModel {
    static listarTodos() {
        return livros;
    }

    static buscarPorId(id) {
        return livros.find(livro => livro.id === Number(id));
    }

    static criar(dadosLivro) {
        const novoLivro = {
            id: proximoId++,
            titulo: dadosLivro.titulo,
            autor: dadosLivro.autor,
            ano: dadosLivro.ano,
            genero: dadosLivro.genero
        };
        livros.push(novoLivro);
        return novoLivro;
    }

    static atualizar(id, dadosAtualizados) {
        const index = livros.findIndex(livro => livro.id === Number(id));
        if (index === -1) return null;

        livros[index] = {...livros[index], ...dadosAtualizados, id: Number(id) };
        return livros[index];
    }

    static deletar(id) {
        const index = livros.findIndex(livro => livro.id === Number(id));
        if (index === -1) return false;

        livros.splice(index, 1);
        return true;
    }
}

module.exports = LivroModel;