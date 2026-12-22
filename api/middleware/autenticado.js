const { verify, decode } = require('jsonwebtoken')
const jsonSecret = require('../config/jsonSecret')

module.exports = async (req, res, next) => {
    const token = req.headers.authorization

    if (!token) {
        return res.status(401).send({ message: 'token não informado' })
    }

    const [, accessToken] = token.split(' ')

    if (!accessToken) {
        return res.status(401).send({ message: 'token inválido' })
    }

    try {
        verify(accessToken, jsonSecret.secret)

        const { id, email } = decode(accessToken)

        req.usuarioId = id
        req.usuarioEmail = email

        return next()
    } catch (error) {
        return res.status(401).send({ message: 'Usuário não autorizado' })
    }
}
