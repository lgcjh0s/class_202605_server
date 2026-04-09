import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entity/user.entity';
import { PassportModule } from "@nestjs/passport";
import { JwtService } from "@nestjs/jwt";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User
    ]),
    PassportModule
  ],
  providers: [
    AuthService,
    JwtService
  ],
  controllers: [AuthController]
})
export class AuthModule {}
