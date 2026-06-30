import { Module } from '@nestjs/common';
import { TareasModule } from './tareas/tareas.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    // Cargar variables de entorno desde el archivo .env y hacerlas disponibles globalmente
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    // Configurar la conexión a la base de datos MongoDB usando Mongoose
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('DB_URI'),
      }),
    }),
    TareasModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
