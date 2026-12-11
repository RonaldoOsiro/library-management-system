import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  const corsOrigins = (process.env.CORS_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  app.enableCors(
    corsOrigins.length
      ? { origin: corsOrigins, methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', credentials: true }
      : undefined,
  );
  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
