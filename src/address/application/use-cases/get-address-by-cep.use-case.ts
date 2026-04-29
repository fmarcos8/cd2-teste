import { Inject, Injectable } from "@nestjs/common";
import { Address } from "../../core/domain/addresss.entity";
import { ADDRESS_PORT_REPOSITORY, type IAddressPortRepository } from "../../core/ports/address.port";
import { CACHE_PORT_REPOSITORY, type ICachePortRepository } from "../../core/ports/cache.port";
import { QUEUE_PORT_REPOSITORY, type IQueuePortRepository } from "../../core/ports/queue.port";
import { VIACEP_PORT_REPOSITORY, type IViaCepPortRepository } from "../../core/ports/viacep.port";

@Injectable()
export class GetAddressByCepUseCase {
	constructor(
		@Inject(ADDRESS_PORT_REPOSITORY)
		private readonly addressRepo: IAddressPortRepository,
		@Inject(VIACEP_PORT_REPOSITORY)
		private readonly viaCepRepo: IViaCepPortRepository,
		@Inject(CACHE_PORT_REPOSITORY)
		private readonly cacheRepo: ICachePortRepository,
		@Inject(QUEUE_PORT_REPOSITORY)
		private readonly queueRepo: IQueuePortRepository
	) {}

	async execute(cep: string): Promise<Address | null> {
		cep = cep.replace(/\D/g, '')

		//Busca no cache, se existir retorna
		const cacheData = await this.cacheRepo.get(cep)
		if (cacheData) {
			return cacheData
		}

		//Busca no banco, fonte real dos dados 
		const dbData = await this.addressRepo.findByCep(cep)

		if (!dbData) {
			//Busca na api do viacep caso não exista no banco
			const address = await this.viaCepRepo.fetchCepInfo(cep)

			//enfileirar um job para persistencia no banco e cache
			await this.queueRepo.enqueueAddress(cep, address)
			
			return address
		}

		//Se existir no banco, salva no cache para consultas subsequentes (ttl padrão de 3600 segundos)
		await this.cacheRepo.set(cep, dbData)

		return dbData
	}
}