const { v4: uuidv4 } = require('uuid')
const database = require('../models')

class RoleService {
    async cadastrar(dto) {
        if (!dto.nome || !dto.descricao) {
            throw new Error('Nome e descrição são obrigatórios')
        }

        const role = await database.roles.findOne({
            where: {
                nome: dto.nome
            }
        })

        if (role) {
            throw new Error('Role já cadastrada')
        }

        try {
            const newRole = await database.roles.create({
                id: uuidv4(),
                nome: dto.nome,
                descricao: dto.descricao
            })

            return newRole
        } catch (error) {
            console.error('Message error: ', error.message)
            throw error
        }
    }

    async buscarTodasRoles() {
        return database.roles.findAll()
    }

    async buscarRolePorId(id) {
        const role = await database.roles.findOne({
            where: {
                id: id
            }
        })

        if (!role) {
            throw new Error('Role informada não cadastrada!')
        }

        return role
    }

    async editarRole(dto) {
        const role = await database.roles.findOne({
            where: {
                id: dto.id
            }
        })

        if (!role) {
            throw new Error('Role informada não cadastrada!')
        }

        try {
            role.nome = dto.nome
            role.descricao = dto.descricao

            await role.save()

            return await role.reload()
        } catch (error) {
            console.error('Message error: ', error.message)
            throw error
        }
    }

    async deletarRole(id) {
        const role = await database.roles.findOne({
            where: {
                id: id
            }
        })

        if (!role) {
            throw new Error('Role informada não cadastrada!')
        }

        try {
            await database.roles.destroy({
                where: {
                    id: id
                }
            })
        } catch (error) {
            console.error('Message error: ', error.message)
            throw error
        }
    }
}

module.exports = RoleService
