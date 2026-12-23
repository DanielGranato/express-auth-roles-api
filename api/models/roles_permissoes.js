'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class roles_permissoes extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Tabela de junção: cada linha liga 1 role a 1 permissão.
      roles_permissoes.belongsTo(models.roles, { foreignKey: 'role_id', as: 'role' });
      roles_permissoes.belongsTo(models.permissoes, { foreignKey: 'permissao_id', as: 'permissao' });
    }
  }
  roles_permissoes.init({
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },
    role_id: DataTypes.UUID,
    permissao_id: DataTypes.UUID
  }, {
    sequelize,
    modelName: 'roles_permissoes',
  });
  return roles_permissoes;
};