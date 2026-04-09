import { Inject, Injectable } from '@nestjs/common';
import { BaseService } from 'src/base/base.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { ComCode } from 'src/entity/comcode.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class MemoryService extends BaseService {

    constructor (
        @Inject(CACHE_MANAGER)
        private readonly cacheManager: Cache,
        @InjectRepository(ComCode)
        private comCodeRepository: Repository<ComCode>
    ) {
        super();
    }
}
