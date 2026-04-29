import { InjectQueue } from "@nestjs/bullmq";
import { ConsoleLogger, Injectable, Logger } from "@nestjs/common";
import { Queue } from "bullmq";
import { Address } from "../../core/domain/addresss.entity";
import { IQueuePortRepository } from "../../core/ports/queue.port";

@Injectable()
export class BullMqAdapter implements IQueuePortRepository {
	private readonly logger = new Logger(BullMqAdapter.name)
	constructor(
		@InjectQueue('address-queue')
		private readonly addressQueue: Queue
	) { }

	async getJobs() {
		return await this.addressQueue.getJobs([
			'waiting',
			'active',
			'completed',
			'failed',
			'delayed',
		])
	}

	async enqueueAddress(cep: string, address: Address): Promise<void> {
		await this.addressQueue.add(
			'job_address_persistence',
			{ cep, address },
			{ jobId: `persist-${cep}` }
		);
		this.logger.log('JOB REGISTRADO!')
	}
}