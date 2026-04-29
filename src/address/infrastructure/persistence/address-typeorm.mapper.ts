import { Address } from "../../core/domain/addresss.entity";
import { AddressOrmEntity } from "./address-typeorm.entity";

export class AddressMapper {
	static toDomain(persistence: AddressOrmEntity): Address {
		return new Address(
			persistence.cep,
			persistence.street,
			persistence.neighborhood,
			persistence.city,
			persistence.state,
			persistence.id
		);
	}

	static toPersistence(address: Address): AddressOrmEntity {
		const entity = new AddressOrmEntity();
		entity.cep = address.cep;
		entity.street = address.street;
		entity.neighborhood = address.neighborhood;
		entity.city = address.city;
		entity.state = address.state;

		return entity;
	}
}