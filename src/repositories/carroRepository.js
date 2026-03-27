const pool = require("../config/mysql");

async function buscarCarroPorId(id) {
    const [rows] = await pool.execute("SELECT * FROM cars WHERE id = ?", [id]);
    return rows[0] || null;
}

async function criarCarro(dadosCarro) {
    const { marca, modelo, ano, cor, preco } = dadosCarro;

    const [result] = await pool.execute(
        "INSERT INTO cars (marca, modelo, ano, cor, preco) VALUES (?, ?, ?, ?, ?)",
        [marca, modelo, ano, cor, preco]
    );

    return buscarCarroPorId(result.insertId);
}

async function atualizarCarro(id, dadosCarro) {
    const { marca, modelo, ano, cor, preco } = dadosCarro;

    const [result] = await pool.execute(
        "UPDATE cars SET marca = ?, modelo = ?, ano = ?, cor = ?, preco = ? WHERE id = ?",
        [marca, modelo, ano, cor, preco, id]
    );

    if (result.affectedRows === 0) {
        return null;
    }

    return buscarCarroPorId(id);
}

async function excluirCarro(id) {
    const [result] = await pool.execute("DELETE FROM cars WHERE id = ?", [id]);
    return result.affectedRows > 0;
}

module.exports = {
    buscarCarroPorId,
    criarCarro,
    atualizarCarro,
    excluirCarro
};
