import { Inject, Injectable, Logger } from "@nestjs/common";
import { Address } from "../../core/domain/addresss.entity";
import { ADDRESS_PORT_REPOSITORY, type IAddressPortRepository } from "../../core/ports/address.port";
import { CACHE_PORT_REPOSITORY, type ICachePortRepository } from "../../core/ports/cache.port";

@Injectable()
export class CreateAddressUseCase {
	private readonly logger = new Logger(CreateAddressUseCase.name)

	constructor(
		@Inject(ADDRESS_PORT_REPOSITORY)
		private readonly addressRepo: IAddressPortRepository,
		@Inject(CACHE_PORT_REPOSITORY)
		private readonly cacheRepo: ICachePortRepository
	) {}

	async execute(cep: string, address: Partial<Address>): Promise<void> {
		//Verifica se existe no banco para evitar duplicados
		const exists = await this.addressRepo.findByCep(cep);
		if (exists) {
			this.logger.warn(`O ${cep} ja existe na base de dados`)
			return;
		}

		//Salva o cep no banco de dados e no cache
		const saved = await this.addressRepo.create({...address, cep})
		await this.cacheRepo.set(cep, saved, 3600)
		this.logger.log(`O ${cep} foi cadastrado!`)
	}
}