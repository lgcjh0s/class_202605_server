import { Module } from '@nestjs/common';
import { SpaService } from './spa.service';
import { SpaController } from './spa.controller';

@Module({
  providers: [SpaService],
  controllers: [SpaController]
})
export class SpaModule {}
