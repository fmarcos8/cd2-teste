export class Address {
	constructor(
		public readonly cep: string,
		public readonly street?: string,
		public readonly neighborhood?: string,
		public readonly city?: string,
		public readonly state?: string,
		public readonly id?: number
	) {}
}