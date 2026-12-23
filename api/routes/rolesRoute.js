const { Router } = require('express')
const RoleController = require('../controllers/roleController')
const roles = require('../middleware/roles')

const router = Router()

// Administração de roles: somente Admin
router
    .post('/roles', roles(['Admin']), RoleController.cadastrar)
    .get('/roles', roles(['Admin']), RoleController.buscarTodasRoles)
    .get('/roles/id/:id', roles(['Admin']), RoleController.buscarRolePorId)
    .put('/roles/id/:id', roles(['Admin']), RoleController.editarRole)
    .delete('/roles/id/:id', roles(['Admin']), RoleController.deletarRole)

module.exports = router
