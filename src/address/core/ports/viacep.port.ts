import { Address } from "../domain/addresss.entity";

export const VIACEP_PORT_REPOSITORY = Symbol('VIACEP_PORT_REPOSITORY');

export interface IViaCepPortRepository {
	fetchCepInfo(cep: string): Promise<Address>;
}