import Redis from "ioredis";
import { InjectRedis } from "@nestjs-modules/ioredis";
import { Address } from "../../core/domain/addresss.entity";
import { ICachePortRepository } from "../../core/ports/cache.port";
import { Injectable, Logger } from "@nestjs/common";
import { AddressMapper } from "../persistence/address-typeorm.mapper";

@Injectable()
export class RedisAdapter implements ICachePortRepository {
	private readonly logger = new Logger(RedisAdapter.name)
	private readonly TTL = 3600

	constructor(
		@InjectRedis()
		private readonly redis: Redis
	) {}

	async get(key: string): Promise<Address | null> {
		const cacheData = await this.redis.get(key)
		if (!cacheData) 
			return null;
		
		const addressCached = JSON.parse(cacheData)
		return new Address(
			addressCached.cep,
			addressCached.street,
			addressCached.neighborhood,
			addressCached.city,
			addressCached.state,
			addressCached.id
		)
	}

	async set(key: string, value: Address, ttlSeconds?: number): Promise<void> {
		await this.redis.set(key, JSON.stringify(value), 'EX', ttlSeconds ?? this.TTL);
	}	
}