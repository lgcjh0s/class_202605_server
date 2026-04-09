import { Controller, Get, NotFoundException, Query, Res, Session } from '@nestjs/common';
import { Response } from 'express';
import { BaseController } from 'src/base/base.controller';
import { User } from 'src/entity/user.entity';
import { UserService } from 'src/user/user.service';

@Controller('session')
export class SessionController extends BaseController {

    constructor (
        private readonly userService: UserService
    ) {
        super();
    }
}
