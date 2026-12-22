'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class permissoes extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // N:N permissoes <-> usuarios (atribuição direta), pela tabela usuarios_permissoes
      // (lado inverso da associação definida em usuarios)
      permissoes.belongsToMany(models.usuarios, {
        through: models.usuarios_permissoes,
        as: 'usuarios',
        foreignKey: 'permissao_id',
        otherKey: 'usuario_id'
      });

      // N:N permissoes <-> roles, pela tabela roles_permissoes
      // (lado inverso da associação definida em roles)
      permissoes.belongsToMany(models.roles, {
        through: models.roles_permissoes,
        as: 'roles',
        foreignKey: 'permissao_id',
        otherKey: 'role_id'
      });
    }
  }
  permissoes.init({
    nome: DataTypes.STRING,
    descricao: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'permissoes',
  });
  return permissoes;
};