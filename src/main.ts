import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from 'src/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

	const config = new DocumentBuilder()
		.setTitle('CEP API')
		.setDescription('API para consulta e armazenamento de endereços por CEP')
		.setVersion('1.0')
		.addTag('addresses')
		.build()

	const documentFactory = () => SwaggerModule.createDocument(app, config)
	SwaggerModule.setup('api/docs', app, documentFactory)

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
