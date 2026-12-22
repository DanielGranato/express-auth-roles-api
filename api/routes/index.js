const bodyParser = require('body-parser')

const produto = require('./produtoRoute')
const usuario = require('./usuariosRoute')
const auth = require('./authRoute')
const role = require('./rolesRoute')
const permissao = require('./permissoesRoute')
const seguranca = require('./seguranca')
const autenticado = require('../middleware/autenticado')

module.exports = app => {
  app.use(
    bodyParser.json(),
    auth,
    usuario,
    autenticado,
    produto,
    role,
    permissao,
    seguranca
  )
}
