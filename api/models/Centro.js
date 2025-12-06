import { DataTypes, Model } from 'sequelize';
import sequelize from '../db.js';

class Centro extends Model {}

Centro.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "id"
        },
        nombre: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "nombre"
        },
        direccion: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "direccion"
        }
    }, {
        sequelize,
        modelName: "Centro",
        tableName: "Centro",
        timestamps: false
    }
);

export default Centro;