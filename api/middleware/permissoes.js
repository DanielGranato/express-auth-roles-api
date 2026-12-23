const database = require('../models')

// Libera a rota se o usuário logado tiver ALGUMA das permissões da lista,
// seja atribuída direto ao usuário ou concedida por uma de suas roles.
// Uso: permissoes(['criar_produto']). Deve vir depois do middleware autenticado.
const permissoes = (listaPermissoes) => {
    return async (req, res, next) => {
        try {
            const { usuarioId } = req

            const usuario = await database.usuarios.findOne({
                include: [
                    {
                        model: database.roles,
                        as: 'usuario_roles',
                        attributes: ['id', 'nome'],
                        through: {
                            attributes: [],
                        },
                        include: [
                            {
                                model: database.permissoes,
                                as: 'roles_das_permissoes',
                                attributes: ['id', 'nome'],
                                through: {
                                    attributes: [],
                                }
                            }
                        ]
                    },
                    {
                        model: database.permissoes,
                        as: 'usuario_permissoes',
                        attributes: ['id', 'nome'],
                        through: {
                            attributes: [],
                        }
                    }
                ],
                where: {
                    id: usuarioId
                }
            })

            if (!usuario) {
                return res.status(401).send('Usuario não cadastrado')
            }

            // Junta as permissões diretas com as vindas de cada role
            const nomesPermissoes = new Set([
                ...usuario.usuario_permissoes.map((p) => p.nome),
                ...usuario.usuario_roles.flatMap((role) =>
                    role.roles_das_permissoes.map((p) => p.nome)
                )
            ])

            const possuiPermissao = listaPermissoes.some((nome) => nomesPermissoes.has(nome))

            if (!possuiPermissao) {
                return res.status(403).send('Usuario não possui acesso a essa rota')
            }

            return next()
        } catch (error) {
            return res.status(500).send({ message: error.message })
        }
    }
}

module.exports = permissoes
