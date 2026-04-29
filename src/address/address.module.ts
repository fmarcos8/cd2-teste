import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AddressOrmEntity } from './infrastructure/persistence/address-typeorm.entity';
import { GetAddressByCepUseCase } from './application/use-cases/get-address-by-cep.use-case';
import { ADDRESS_PORT_REPOSITORY } from './core/ports/address.port';
import { AddressTypeOrmRepository } from './infrastructure/persistence/address-typeorm.repository';
import { VIACEP_PORT_REPOSITORY } from './core/ports/viacep.port';
import { ViaCepAdapter } from './infrastructure/adapters/viacep.adapter';
import { AddressController } from './presentation/controller/address.controller';
import { CACHE_PORT_REPOSITORY } from './core/ports/cache.port';
import { RedisAdapter } from './infrastructure/adapters/redis.adapter';
import { BullModule } from '@nestjs/bullmq';
import { QUEUE_PORT_REPOSITORY } from './core/ports/queue.port';
import { BullMqAdapter } from './infrastructure/adapters/bullmq.adapter';
import { CreateAddressUseCase } from './application/use-cases/create-address.use-case';
import { JobsProcessor } from './presentation/jobs.processor';

@Module({
	imports: [
		TypeOrmModule.forFeature([AddressOrmEntity]),
		BullModule.registerQueue({
			name: 'address-queue'
		})
	],
	providers: [
		GetAddressByCepUseCase,
		CreateAddressUseCase,
		
		{ provide: ADDRESS_PORT_REPOSITORY, useClass: AddressTypeOrmRepository },
		{ provide: VIACEP_PORT_REPOSITORY, useClass: ViaCepAdapter },
		{ provide: CACHE_PORT_REPOSITORY, useClass: RedisAdapter },
		{ provide: QUEUE_PORT_REPOSITORY, useClass: BullMqAdapter },
		
		JobsProcessor,
	],
	controllers: [AddressController]
})
export class AddressModule {}
