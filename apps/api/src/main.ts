import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getAppConfig } from './config/app.config';
import { loadEnvFile } from './config/env-loader';

async function bootstrap() {
  loadEnvFile();

  const app = await NestFactory.create(AppModule);
  const appConfig = getAppConfig();

  app.setGlobalPrefix('api/v1');
  app.enableCors({
    credentials: true,
    origin: appConfig.corsOrigins,
  });

  await app.listen(appConfig.port, '0.0.0.0');
}

void bootstrap();
