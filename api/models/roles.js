'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class roles extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // N:N roles <-> usuarios, pela tabela intermediária usuarios_roles
      // (lado inverso da associação definida em usuarios)
      roles.belongsToMany(models.usuarios, {
        through: models.usuarios_roles,
        as: 'usuarios',
        foreignKey: 'role_id',
        otherKey: 'usuario_id'
      });

      // N:N roles <-> permissoes, pela tabela intermediária roles_permissoes
      // Uso: role.getRoles_das_permissoes(), include: 'roles_das_permissoes'
      roles.belongsToMany(models.permissoes, {
        through: models.roles_permissoes,
        as: 'roles_das_permissoes',
        foreignKey: 'role_id',
        otherKey: 'permissao_id'
      });
    }
  }
  roles.init({
    nome: DataTypes.STRING,
    descricao: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'roles',
  });
  return roles;
};