'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class usuarios_roles extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Tabela de junção: cada linha liga 1 usuário a 1 role.
      // Permite incluir o usuário/role a partir da linha da junção.
      usuarios_roles.belongsTo(models.usuarios, { foreignKey: 'usuario_id', as: 'usuario' });
      usuarios_roles.belongsTo(models.roles, { foreignKey: 'role_id', as: 'role' });
    }
  }
  usuarios_roles.init({
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },
    usuario_id: DataTypes.UUID,
    role_id: DataTypes.UUID
  }, {
    sequelize,
    modelName: 'usuarios_roles',
  });
  return usuarios_roles;
};