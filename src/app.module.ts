import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RedisModule } from '@nestjs-modules/ioredis';
import { AppService } from './app.service';
import { AddressOrmEntity } from './address/infrastructure/persistence/address-typeorm.entity';
import { AddressModule } from './address/address.module';
import { BullModule } from '@nestjs/bullmq';

@Module({
  imports: [
		TypeOrmModule.forRoot({
			type: 'mysql',
			host: 'db',
			port: 3306,
			username: 'admin',
			password: 'password',
			database: 'db_cep',
			entities: [AddressOrmEntity]
		}),

		RedisModule.forRoot({
			type: 'single',
			url: 'redis://redis:6379'
		}),

		BullModule.forRoot({
			connection: {
				host: 'redis',
				port: 6379
			}
		}),

		AddressModule
	],
  providers: [],
  controllers: [],
})
export class AppModule {}
