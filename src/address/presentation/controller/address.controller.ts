import { Controller, Get, HttpCode, HttpStatus, Param } from "@nestjs/common";
import { GetAddressByCepUseCase } from "../../application/use-cases/get-address-by-cep.use-case";
import { ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";
import { AddressDto } from "../dto/address.dto";

@Controller('address')
export class AddressController {
	constructor(
		private readonly getAddressByCepUseCase: GetAddressByCepUseCase,
	){}

	@Get(':cep')
	@HttpCode(HttpStatus.OK)
	@ApiOperation({
		summary: 'Buscar endereço por CEP'
	})
	@ApiParam({
		name: 'cep',
		example: '01001000',
		description: 'CEP contendo apenas números'
	})
	@ApiResponse({
		status: 200,
		description: 'Endereço encontrado com sucesso',
		type: AddressDto
	})
	@ApiResponse({
		status: 404,
		description: 'Endereço não encontrado'
	})
	@ApiResponse({ 
		status: 500, 
		description: 'Erro interno do servidor' 
	})
	@ApiResponse({ 
		status: 400, 
		description: 'CEP inválido' 
	})
	async getAddress(@Param('cep') cep: string) {
		return await this.getAddressByCepUseCase.execute(cep);
	}
}