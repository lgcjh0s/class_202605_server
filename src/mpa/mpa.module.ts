import { Module } from '@nestjs/common';
import { MpaService } from './mpa.service';
import { MpaController } from './mpa.controller';

@Module({
  providers: [MpaService],
  controllers: [MpaController]
})
export class MpaModule {}
