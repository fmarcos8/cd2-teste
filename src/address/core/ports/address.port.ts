import { Address } from "../domain/addresss.entity";

export const ADDRESS_PORT_REPOSITORY = Symbol('ADDRESS_PORT_REPOSITORY');

export interface IAddressPortRepository {
	create(address: Partial<Address>): Promise<Address>;
	//verifyExists(cep: string): Promise<boolean>;
	findByCep(cep: string): Promise<Address | null>;
}