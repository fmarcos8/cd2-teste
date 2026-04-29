import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { Logger } from "@nestjs/common";
import { CreateAddressUseCase } from "../application/use-cases/create-address.use-case";

@Processor('address-queue')
export class JobsProcessor extends WorkerHost {
	private readonly logger = new Logger(JobsProcessor.name);

	constructor(private readonly createAddressUserCase: CreateAddressUseCase) {
		super()
	}

	async process(job: Job): Promise<any> {
		if (job.name !== 'job_address_persistence') return;
		this.logger.log("Iniciando Worker!");
		const { cep, address } = job.data;
		try {
			await this.createAddressUserCase.execute(cep, address);
		} catch(err) {
			this.logger.error(`Erro eu processar o job ${job.name}`, err)
		}
	}
}