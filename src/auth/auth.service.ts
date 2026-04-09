import { Body, Injectable, NotFoundException, Post, UnauthorizedException } from '@nestjs/common';
import { BaseService } from 'src/base/base.service';
import { JwtService } from "@nestjs/jwt";
import { Repository } from "typeorm";
import { User } from 'src/entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { keyStore } from 'src/security/security.keys';
import { IToken } from 'src/common/common.interfaces';

@Injectable()
export class AuthService extends BaseService {
    
    constructor (
        private readonly jwtService: JwtService,
        @InjectRepository(User)
        private userRepository: Repository<User>
    ) {
        super();
    }
}
