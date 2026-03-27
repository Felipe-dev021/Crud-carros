function validateCarro(req, res, next) {
    const { marca, modelo, ano, cor, preco } = req.body;

    if (!marca || !modelo || !ano || !cor || preco === undefined) {
        return res.status(400).json({ erro: "Campos obrigatorios: marca, modelo, ano, cor, preco" });
    }

    next();
}

module.exports = validateCarro;
