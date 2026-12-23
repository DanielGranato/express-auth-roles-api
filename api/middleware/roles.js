const database = require('../models')

// Libera a rota se o usuário logado tiver ALGUMA das roles da lista.
// Uso: roles(['Gerente', 'Admin']). Deve vir depois do middleware autenticado.
const roles = (listaRoles) => {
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

            const possuiRole = usuario.usuario_roles
                .map((role) => role.nome)
                .some((nome) => listaRoles.includes(nome))

            if (!possuiRole) {
                return res.status(403).send('Usuario não possui acesso a essa rota')
            }

            return next()
        } catch (error) {
            return res.status(500).send({ message: error.message })
        }
    }
}

module.exports = roles
