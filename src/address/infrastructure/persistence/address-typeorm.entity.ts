import {
	Index,
	Column,
	Entity,
	PrimaryGeneratedColumn,
} from "typeorm";

@Index(['cep'])
@Entity('addresses')
export class AddressOrmEntity {
	@PrimaryGeneratedColumn()
	id?: number;

	@Column({ length: 8, unique: true })
	cep!: string;

	@Column({ length: 255, nullable: true })
	street?: string;

	@Column({ length: 255, nullable: true })
	neighborhood?: string;

	@Column({ length: 255, nullable: true })
	city?: string;

	@Column({ length: 2, nullable: true })
	state?: string;
}