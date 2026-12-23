'use strict';
const { v4: uuidv4 } = require('uuid')
const { hash } = require('bcryptjs')

// Cria roles, permissões e o primeiro usuário Admin.
// Pode ser executado mais de uma vez: registros já existentes são reaproveitados.
// Credenciais do admin: ADMIN_EMAIL / ADMIN_SENHA (veja .env.example). Defina ADMIN_SENHA antes
// de rodar o seed; sem ela, usa a senha padrão 'admin123', que não deve ser usada fora de desenvolvimento.
const ROLES = [
  { nome: 'Admin', descricao: 'Acesso total ao sistema' },
  { nome: 'Gerente', descricao: 'Gerencia produtos e consulta usuários' }
]

const PERMISSOES = [
  { nome: 'criar_produto', descricao: 'Cadastrar produtos' },
  { nome: 'ver_produto', descricao: 'Consultar um produto' },
  { nome: 'editar_produto', descricao: 'Editar produtos' },
  { nome: 'deletar_produto', descricao: 'Deletar produtos' }
]

// Retorna o id do registro com esse nome na tabela, criando-o se não existir
async function obterOuCriar(queryInterface, tabela, dados) {
  const [existente] = await queryInterface.sequelize.query(
    `SELECT id FROM ${tabela} WHERE nome = :nome LIMIT 1`,
    { replacements: { nome: dados.nome }, type: 'SELECT' }
  )
  if (existente) return existente.id

  const id = uuidv4()
  const agora = new Date()
  await queryInterface.bulkInsert(tabela, [{ id, ...dados, createdAt: agora, updatedAt: agora }])
  return id
}

// Cria o vínculo na tabela de junção apenas se ainda não existir
async function vincular(queryInterface, tabela, colunaA, idA, colunaB, idB) {
  const [existente] = await queryInterface.sequelize.query(
    `SELECT id FROM ${tabela} WHERE ${colunaA} = :idA AND ${colunaB} = :idB LIMIT 1`,
    { replacements: { idA, idB }, type: 'SELECT' }
  )
  if (existente) return

  const agora = new Date()
  await queryInterface.bulkInsert(tabela, [{
    id: uuidv4(), [colunaA]: idA, [colunaB]: idB, createdAt: agora, updatedAt: agora
  }])
}

module.exports = {
  async up(queryInterface) {
    const roleIds = {}
    for (const role of ROLES) {
      roleIds[role.nome] = await obterOuCriar(queryInterface, 'roles', role)
    }

    const permissaoIds = []
    for (const permissao of PERMISSOES) {
      permissaoIds.push(await obterOuCriar(queryInterface, 'permissoes', permissao))
    }

    // Admin recebe todas as permissões; Gerente, as de produto exceto deletar
    for (const permissaoId of permissaoIds) {
      await vincular(queryInterface, 'roles_permissoes', 'role_id', roleIds.Admin, 'permissao_id', permissaoId)
    }
    for (const permissaoId of permissaoIds.slice(0, 3)) {
      await vincular(queryInterface, 'roles_permissoes', 'role_id', roleIds.Gerente, 'permissao_id', permissaoId)
    }

    // Usuário admin inicial
    const email = process.env.ADMIN_EMAIL || 'admin@admin.com'
    const [admin] = await queryInterface.sequelize.query(
      'SELECT id FROM usuarios WHERE email = :email LIMIT 1',
      { replacements: { email }, type: 'SELECT' }
    )

    let adminId = admin && admin.id
    if (!adminId) {
      adminId = uuidv4()
      const agora = new Date()
      await queryInterface.bulkInsert('usuarios', [{
        id: adminId,
        nome: 'Administrador',
        email,
        senha: await hash(process.env.ADMIN_SENHA || 'admin123', 8),
        createdAt: agora,
        updatedAt: agora
      }])
    }

    await vincular(queryInterface, 'usuarios_roles', 'usuario_id', adminId, 'role_id', roleIds.Admin)
  },

  async down(queryInterface) {
    const email = process.env.ADMIN_EMAIL || 'admin@admin.com'
    await queryInterface.bulkDelete('usuarios', { email })
    await queryInterface.bulkDelete('roles', { nome: ROLES.map((r) => r.nome) })
    await queryInterface.bulkDelete('permissoes', { nome: PERMISSOES.map((p) => p.nome) })
  }
};
