import { Controller, Get, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import { BaseController } from 'src/base/base.controller';
import { ComCode } from 'src/entity/comcode.entity';
import { MemoryService } from './memory.service';

@Controller('memory')
export class MemoryController extends BaseController {

    constructor (
        private readonly memoryService: MemoryService
    ) {
        super();
    }
}
