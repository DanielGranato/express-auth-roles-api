'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class usuarios_permissoes extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Tabela de junção: cada linha liga 1 usuário a 1 permissão direta.
      usuarios_permissoes.belongsTo(models.usuarios, { foreignKey: 'usuario_id', as: 'usuario' });
      usuarios_permissoes.belongsTo(models.permissoes, { foreignKey: 'permissao_id', as: 'permissao' });
    }
  }
  usuarios_permissoes.init({
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },
    usuario_id: DataTypes.UUID,
    permissao_id: DataTypes.UUID
  }, {
    sequelize,
    modelName: 'usuarios_permissoes',
  });
  return usuarios_permissoes;
};