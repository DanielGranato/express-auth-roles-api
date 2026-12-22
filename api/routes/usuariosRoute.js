const { Router } = require('express')
const UsuarioController = require('../controllers/usuarioController')
const autenticado = require('../middleware/autenticado')

const router = Router()

router
    .post('/usuarios', UsuarioController.cadastrar)
    .get('/usuarios', autenticado, UsuarioController.buscarTodosUsuarios)
    .get('/usuarios/id/:id', autenticado, UsuarioController.buscarUsuarioPorId)
    .put('/usuarios/id/:id', autenticado, UsuarioController.editarUsuario)
    .delete('/usuarios/id/:id', autenticado, UsuarioController.deletarUsuario)

module.exports = router
