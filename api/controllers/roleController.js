const RoleService = require('../services/roleService')
const roleService = new RoleService()

class RoleController {
    static async cadastrar(req, res) {
        const { nome, descricao } = req.body

        try {
            const role = await roleService.cadastrar({ nome, descricao })

            res.status(201).json(role)
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }

    static async buscarTodasRoles(req, res) {
        try {
            const roles = await roleService.buscarTodasRoles()

            res.status(200).json(roles)
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }

    static async buscarRolePorId(req, res) {
        const { id } = req.params

        try {
            const role = await roleService.buscarRolePorId(id)

            res.status(200).json(role)
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }

    static async editarRole(req, res) {
        const { id } = req.params
        const { nome, descricao } = req.body

        try {
            const role = await roleService.editarRole({ id, nome, descricao })

            res.status(200).json(role)
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }

    static async deletarRole(req, res) {
        const { id } = req.params

        try {
            await roleService.deletarRole(id)

            res.status(200).send({ message: 'Role deletada com sucesso!' })
        } catch (error) {
            console.log('Message error: ', error.message)
            res.status(400).send({ message: error.message })
        }
    }
}

module.exports = RoleController
