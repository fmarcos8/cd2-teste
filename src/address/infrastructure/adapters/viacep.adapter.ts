import { Injectable, NotFoundException } from "@nestjs/common";
import axios, { AxiosInstance } from "axios";
import { Address } from "../../core/domain/addresss.entity";
import { IViaCepPortRepository } from "../../core/ports/viacep.port";

interface ViaCepResponse {
	cep: string;
	logradouro: string;
	bairro: string;
	localidade: string;
	uf: string;
	erro?: boolean;
}

@Injectable()
export class ViaCepAdapter implements IViaCepPortRepository {
	private readonly client: AxiosInstance

	constructor() {
		this.client = axios.create({
			baseURL: 'https://viacep.com.br/ws',
			timeout: 5000
		})
	}

	async fetchCepInfo(cep: string): Promise<Address> {
		try {
			const { data } = await this.client.get<ViaCepResponse>(`/${cep}/json`);

			if (data.erro) {
				throw new NotFoundException(`CEP ${cep} not found`);
			}

			return new Address(
				data.cep,
				data.logradouro,
				data.bairro,
				data.localidade,
				data.uf
			);
		} catch(error) {
			throw error;
		}
	}
}