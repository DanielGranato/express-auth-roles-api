const UsuarioService = require('../services/usuarioService')
const usuarioService = new UsuarioService()

class UsuarioController {
    static async cadastrar(req, res) {
        const { nome, email, senha } = req.body

        try {
            const usuario = await usuarioService.cadastrar({ nome, email, senha })

            res.status(201).json(usuario)
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }

    static async buscarTodosUsuarios(req, res) {
        try {
            const usuarios = await usuarioService.buscarTodosUsuarios()

            res.status(200).json(usuarios)
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }

    static async buscarUsuarioPorId(req, res) {
        const { id } = req.params

        try {
            const usuario = await usuarioService.buscarUsuarioPorId(id)

            res.status(200).json(usuario)
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }

    static async editarUsuario(req, res) {
        const { id } = req.params
        const { nome, email } = req.body

        try {
            const usuario = await usuarioService.editarUsuario({ id, nome, email })

            res.status(200).json(usuario)
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }

    static async deletarUsuario(req, res) {
        const { id } = req.params

        try {
            await usuarioService.deletarUsuario(id)

            res.status(200).send({ message: 'Usuário deletado com sucesso!' })
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }
}

module.exports = UsuarioController
