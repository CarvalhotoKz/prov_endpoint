import { Model, Column, DataType, PrimaryKey, Table, AutoIncrement} from "sequelize-typescript";

@Table
export class Estilo extends Model<Estilo>{
    @PrimaryKey
    @AutoIncrement
    @Column({ type: DataType.TINYINT})
    declare estilo: number

    @Column({ type: DataType.CHAR(15)})
    declare nome: string
}