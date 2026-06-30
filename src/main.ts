import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validar y transformar los datos de entrada usando pipes globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Elimina propiedades no definidas en los DTOs
      forbidNonWhitelisted: true, // Prohíbe propiedades no definidas en los DTOs
      transform: true, // Transforma los datos de entrada a los tipos definidos en los DTOs
    }),
  );

  // Obtener el puerto desde las variables de entorno usando ConfigService
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 3000;
  await app.listen(port);
  console.log(`Servidor escuchando en http://localhost:${port}`);
}
bootstrap();
