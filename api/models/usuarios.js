'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class usuarios extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // N:N usuarios <-> roles, pela tabela intermediária usuarios_roles
      // Uso: usuario.getUsuario_roles(), include: 'usuario_roles'
      usuarios.belongsToMany(models.roles, {
        through: models.usuarios_roles,
        as: 'usuario_roles',
        foreignKey: 'usuario_id',
        otherKey: 'role_id'
      });

      // N:N usuarios <-> permissoes (permissões atribuídas diretamente ao usuário),
      // pela tabela intermediária usuarios_permissoes
      // Uso: usuario.getUsuario_permissoes(), include: 'usuario_permissoes'
      usuarios.belongsToMany(models.permissoes, {
        through: models.usuarios_permissoes,
        as: 'usuario_permissoes',
        foreignKey: 'usuario_id',
        otherKey: 'permissao_id'
      });
    }
  }
  usuarios.init({
    nome: DataTypes.STRING,
    email: DataTypes.STRING,
    senha: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'usuarios',
    defaultScope: {
      attributes: {
        exclude: ['senha']
      }
    }
  });
  return usuarios;
};