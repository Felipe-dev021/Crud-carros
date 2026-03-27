const express = require('express');
const router = express.Router();

const userController = require("../controllers/userController");
const carroController = require("../controllers/carroController");
const validateUser = require('../middlewares/validateuser');
const validateCarro = require('../middlewares/validatecarro');

//GET Listar Todos
router.get('/users', userController.listUsers);

//GET Listar usuários por ID (req.params)
router.get('/users/:id', userController.getUser);

//POST - Criação de um usuário
router.post('/users', validateUser, userController.createUser);

//PUT - Atualizar usuário
router.put('/users/:id', userController.updateUser);

//DELETE
router.delete('/users/:id', userController.deleteUser);

//POST Criar carro
router.post('/carros', validateCarro, carroController.criarCarro);

//PUT Atualizar carro
router.put('/carros/:id', validateCarro, carroController.atualizarCarro);

//DELETE Excluir carro
router.delete('/carros/:id', carroController.excluirCarro);


module.exports = router;