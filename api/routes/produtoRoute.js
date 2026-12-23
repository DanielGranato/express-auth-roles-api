const { Router } = require('express')
const ProdutoController = require('../controllers/produtoController')
const roles = require('../middleware/roles')
const permissoes = require('../middleware/permissoes')

const router = Router()

// Produtos: listagem por role (gerência), operações pontuais por permissão
router
  .post('/produto', permissoes(['criar_produto']), ProdutoController.cadastrarProduto)
  .get('/produto', roles(['Admin', 'Gerente']), ProdutoController.buscarTodosProdutos)
  .get('/produto/id/:id', permissoes(['ver_produto']), ProdutoController.buscarProdutoPorId)
  .delete('/produto/id/:id', permissoes(['deletar_produto']), ProdutoController.deletarProdutoPorId)
  .put('/produto/id/:id', permissoes(['editar_produto']), ProdutoController.editarProduto)

module.exports = router
