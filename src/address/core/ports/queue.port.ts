import { Address } from "../domain/addresss.entity";

export const QUEUE_PORT_REPOSITORY = Symbol('QUEUE_PORT_REPOSITORY')

export interface IQueuePortRepository {
	enqueueAddress(cep: string, address: Address): Promise<void>;
}