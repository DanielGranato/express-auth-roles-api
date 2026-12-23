const { Router } = require('express')
const SegurancaController = require('../controllers/segurancaController')
const roles = require('../middleware/roles')

const router = Router()

// Atribuição de ACL: somente Admin (evita que um usuário conceda acesso a si mesmo)
router
    .post('/seguranca/acl', roles(['Admin']), SegurancaController.cadastrarAcl)
    .post('/seguranca/permissoes-roles', roles(['Admin']), SegurancaController.cadastrarPermissoesRoles)

module.exports = router
