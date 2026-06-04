import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../config/database';

export interface EspecialidadAttributes {
  ID_especialidad: number;
  Nom_especialidad: string;
  Descripcion?: string;
}

type EspecialidadCreation = Optional<EspecialidadAttributes, 'ID_especialidad'>;

export class Especialidad extends Model<EspecialidadAttributes, EspecialidadCreation> implements EspecialidadAttributes {
  public ID_especialidad!: number;
  public Nom_especialidad!: string;
  public Descripcion?: string;
}

Especialidad.init({
  ID_especialidad:  { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  Nom_especialidad: { type: DataTypes.STRING(40), allowNull: false },
  Descripcion:      { type: DataTypes.STRING(150) },
}, { sequelize, tableName: 'especialidad', modelName: 'Especialidad', timestamps: false });