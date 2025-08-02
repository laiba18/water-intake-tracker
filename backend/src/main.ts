import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Enable CORS for frontend
  app.enableCors({
    origin: 'http://localhost:3000', // your frontend address
    credentials: true,
  });

  await app.listen(3001);
}
bootstrap();
