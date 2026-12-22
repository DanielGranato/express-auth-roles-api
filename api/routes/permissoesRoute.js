const { Router } = require('express')
const PermissaoController = require('../controllers/permissaoController')

const router = Router()

router
    .post('/permissoes', PermissaoController.cadastrar)
    .get('/permissoes', PermissaoController.buscarTodasPermissoes)
    .get('/permissoes/id/:id', PermissaoController.buscarPermissaoPorId)
    .put('/permissoes/id/:id', PermissaoController.editarPermissao)
    .delete('/permissoes/id/:id', PermissaoController.deletarPermissao)

module.exports = router
