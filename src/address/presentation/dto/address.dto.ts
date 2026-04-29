import { ApiProperty } from "@nestjs/swagger";

export class AddressDto {
	@ApiProperty({
		example: 1,
		description: 'ID único do endereço',
		required: false
	}) 
	id?: number;
	
	@ApiProperty({ 
		example: '01001000',
		description: 'CEP contendo apenas números (8 dígitos)',
		required: false
	})
	cep!: string;

	@ApiProperty({ 
		example: 'Praça da Sé',
		description: 'Nome da rua',
		required: false
	})
	street?: string;

	@ApiProperty({ 
		example: 'Sé',
		description: 'Bairro',
		required: false
	})
	neighborhood?: string;

	@ApiProperty({ 
		example: 'São Paulo',
		description: 'Cidade',
		required: false
	})
	city?: string;

	@ApiProperty({ 
		example: 'SP',
		description: 'Estado (UF)',
		required: false
	})
	state?: string;
}