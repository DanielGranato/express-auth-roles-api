const { v4: uuidv4 } = require('uuid')
const database = require('../models')
const { hash } = require('bcryptjs')

const ATRIBUTOS_PUBLICOS = ['id', 'nome', 'email', 'createdAt', 'updatedAt']

class UsuarioService {
    async cadastrar(dto) {
        if (!dto.nome || !dto.email || !dto.senha) {
            throw new Error('Nome, email e senha são obrigatórios')
        }

        const usuario = await database.usuarios.findOne({
            where: {
                email: dto.email
            }
        })

        if (usuario) {
            throw new Error('Usuário já cadastrado')
        }

        const senhaHash = await hash(dto.senha, 8)

        try {
            const newUsuario = await database.usuarios.create({
                id: uuidv4(),
                nome: dto.nome,
                email: dto.email,
                senha: senhaHash
            })

            return {
                id: newUsuario.id,
                nome: newUsuario.nome,
                email: newUsuario.email
            }
        } catch (error) {
            console.error('Message error: ', error.message)
            throw error
        }
    }

    async buscarTodosUsuarios() {
        return database.usuarios.findAll({ attributes: ATRIBUTOS_PUBLICOS })
    }

    async buscarUsuarioPorId(id) {
        const usuario = await database.usuarios.findOne({
            attributes: ATRIBUTOS_PUBLICOS,
            where: {
                id: id
            }
        })

        if (!usuario) {
            throw new Error('Usuário informado não cadastrado!')
        }

        return usuario
    }

    async editarUsuario(dto) {
        const usuario = await database.usuarios.findOne({
            where: {
                id: dto.id
            }
        })

        if (!usuario) {
            throw new Error('Usuário informado não cadastrado!')
        }

        try {
            usuario.nome = dto.nome
            usuario.email = dto.email

            await usuario.save()

            return await this.buscarUsuarioPorId(dto.id)
        } catch (error) {
            console.error('Message error: ', error.message)
            throw error
        }
    }

    async deletarUsuario(id) {
        const usuario = await database.usuarios.findOne({
            where: {
                id: id
            }
        })

        if (!usuario) {
            throw new Error('Usuário informado não cadastrado!')
        }

        try {
            await database.usuarios.destroy({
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

module.exports = UsuarioService
