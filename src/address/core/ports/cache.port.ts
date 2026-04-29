import { Address } from "../domain/addresss.entity";

export const CACHE_PORT_REPOSITORY = Symbol('CACHE_PORT_REPOSITORY')

export interface ICachePortRepository {
	get(key: string): Promise<Address | null>;
	set(key: string, value: Address, ttlSeconds?: number): Promise<void>;
}