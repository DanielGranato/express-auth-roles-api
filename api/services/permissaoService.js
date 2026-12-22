const { v4: uuidv4 } = require('uuid')
const database = require('../models')

class PermissaoService {
    async cadastrar(dto) {
        if (!dto.nome || !dto.descricao) {
            throw new Error('Nome e descrição são obrigatórios')
        }

        const permissao = await database.permissoes.findOne({
            where: {
                nome: dto.nome
            }
        })

        if (permissao) {
            throw new Error('Permissão já cadastrada')
        }

        try {
            const newPermissao = await database.permissoes.create({
                id: uuidv4(),
                nome: dto.nome,
                descricao: dto.descricao
            })

            return newPermissao
        } catch (error) {
            console.error('Message error: ', error.message)
            throw error
        }
    }

    async buscarTodasPermissoes() {
        return database.permissoes.findAll()
    }

    async buscarPermissaoPorId(id) {
        const permissao = await database.permissoes.findOne({
            where: {
                id: id
            }
        })

        if (!permissao) {
            throw new Error('Permissão informada não cadastrada!')
        }

        return permissao
    }

    async editarPermissao(dto) {
        const permissao = await database.permissoes.findOne({
            where: {
                id: dto.id
            }
        })

        if (!permissao) {
            throw new Error('Permissão informada não cadastrada!')
        }

        try {
            permissao.nome = dto.nome
            permissao.descricao = dto.descricao

            await permissao.save()

            return await permissao.reload()
        } catch (error) {
            console.error('Message error: ', error.message)
            throw error
        }
    }

    async deletarPermissao(id) {
        const permissao = await database.permissoes.findOne({
            where: {
                id: id
            }
        })

        if (!permissao) {
            throw new Error('Permissão informada não cadastrada!')
        }

        try {
            await database.permissoes.destroy({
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

module.exports = PermissaoService
