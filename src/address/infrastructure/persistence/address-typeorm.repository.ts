import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { AddressMapper } from "./address-typeorm.mapper";
import { AddressOrmEntity } from "./address-typeorm.entity";
import { IAddressPortRepository } from "../../core/ports/address.port";
import { Address } from "../../core/domain/addresss.entity";

@Injectable()
export class AddressTypeOrmRepository implements IAddressPortRepository {
	constructor(
		@InjectRepository(AddressOrmEntity)
		private readonly repo: Repository<AddressOrmEntity>
	) {}

	async create(address: Partial<Address>): Promise<Address> {
		return await this.repo.save(address);
	}

	async findByCep(cep: string): Promise<Address | null> {
		const address = await this.repo.findOne({ where: { cep } });
		return address ? AddressMapper.toDomain(address) : null;
	}
}