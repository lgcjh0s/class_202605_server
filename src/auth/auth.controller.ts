import { Body, Controller, Post, Headers } from '@nestjs/common';
import { BaseController } from 'src/base/base.controller';
import { User } from 'src/entity/user.entity';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController extends BaseController {

    constructor (
        private authService: AuthService
    ) {
        super();
    }
}
