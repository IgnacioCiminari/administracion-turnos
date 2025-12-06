import { DataTypes, Model } from 'sequelize';
import sequelize from '../db.js';
import Centro from './Centro.js';

class Turno extends Model {}

Turno.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "id"
        },
        profesional: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "profesional"
        },
        especialidad: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "especialidad"
        },
        fecha: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            field: "fecha"
        },
        hora: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "hora"
        },
        consultorio: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "consultorio",
            validate: {
                esFormatoValido(value) {
                    const regex = /^Consultorio\s\d+$/;
                    if (!regex.test(value)) {
                        throw new Error("El consultorio debe comenzar con 'Consultorio' seguido de un número (ej: 'Consultorio 3').");
                    }
                }
            }
        },
        idCentro: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "idCentro"
        },
        estado: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "estado",
            defaultValue: "disponible",
            validate: {
                isIn: [['disponible', 'cancelado', 'reservado']]
            }
        }
    }, {
        sequelize,
        modelName: "Turno",
        tableName: "Turno",
        timestamps: false
    }
);

Turno.belongsTo(Centro, {
    foreignKey: {
        name: "idCentro",
        field: "idCentro"
    },
    as: "centro"
});

Centro.hasMany(Turno, {
    foreignKey: {
        name: "idCentro",
        field: "idCentro"
    },
    as: "turnos"
});

export default Turno;
