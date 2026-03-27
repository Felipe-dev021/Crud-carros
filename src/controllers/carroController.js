const carroRepository = require("../repositories/carroRepository");

async function criarCarro(req, res) {
    const carroCriado = await carroRepository.criarCarro({
        marca: req.body.marca,
        modelo: req.body.modelo,
        ano: req.body.ano,
        cor: req.body.cor,
        preco: req.body.preco
    });

    res.status(201).json(carroCriado);
}

async function atualizarCarro(req, res) {
    const carroAtualizado = await carroRepository.atualizarCarro(req.params.id, {
        marca: req.body.marca,
        modelo: req.body.modelo,
        ano: req.body.ano,
        cor: req.body.cor,
        preco: req.body.preco
    });

    if (!carroAtualizado) {
        return res.status(404).json({ erro: "Carro nao encontrado" });
    }

    res.json(carroAtualizado);
}

async function excluirCarro(req, res) {
    const removido = await carroRepository.excluirCarro(req.params.id);

    if (!removido) {
        return res.status(404).json({ erro: "Carro nao encontrado" });
    }

    res.status(204).send();
}

module.exports = {
    criarCarro,
    atualizarCarro,
    excluirCarro
};
