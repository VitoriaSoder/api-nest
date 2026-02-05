// Arquivo responsável por orquestrar a execução do app.module e iniciar o servidor em uma porta específica 

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3007);
}
void bootstrap();
