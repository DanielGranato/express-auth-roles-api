const { Router } = require('express')
const PermissaoController = require('../controllers/permissaoController')
const roles = require('../middleware/roles')

const router = Router()

// Administração de permissões: somente Admin
router
    .post('/permissoes', roles(['Admin']), PermissaoController.cadastrar)
    .get('/permissoes', roles(['Admin']), PermissaoController.buscarTodasPermissoes)
    .get('/permissoes/id/:id', roles(['Admin']), PermissaoController.buscarPermissaoPorId)
    .put('/permissoes/id/:id', roles(['Admin']), PermissaoController.editarPermissao)
    .delete('/permissoes/id/:id', roles(['Admin']), PermissaoController.deletarPermissao)

module.exports = router
