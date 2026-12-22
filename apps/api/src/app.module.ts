import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { InfoController } from './info.controller';

@Module({
  controllers: [InfoController, HealthController],
})
export class AppModule {}
