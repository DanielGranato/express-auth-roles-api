const { Router } = require('express')
const UsuarioController = require('../controllers/usuarioController')
const autenticado = require('../middleware/autenticado')
const roles = require('../middleware/roles')

const router = Router()

// Cadastro é público (auto-cadastro); gestão de usuários é restrita
router
    .post('/usuarios', UsuarioController.cadastrar)
    .get('/usuarios', autenticado, roles(['Admin', 'Gerente']), UsuarioController.buscarTodosUsuarios)
    .get('/usuarios/id/:id', autenticado, roles(['Admin', 'Gerente']), UsuarioController.buscarUsuarioPorId)
    .put('/usuarios/id/:id', autenticado, roles(['Admin']), UsuarioController.editarUsuario)
    .delete('/usuarios/id/:id', autenticado, roles(['Admin']), UsuarioController.deletarUsuario)

module.exports = router
