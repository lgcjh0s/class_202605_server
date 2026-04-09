import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { LighthouseModule } from './lighthouse/lighthouse.module';
import { CookieModule } from './cookie/cookie.module';
import { User } from './entity/user.entity';
import { UserModule } from './user/user.module';
import { SessionModule } from './session/session.module';
import { ComCode } from './entity/comcode.entity';
import { MemoryModule } from './memory/memory.module';
import { AuthModule } from './auth/auth.module';
import { MpaModule } from './mpa/mpa.module';
import { SpaModule } from './spa/spa.module';
import { ScrapModule } from './scrap/scrap.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'testuser',
      password: 'test01!',
      database: 'testDB',
      entities: [

      ],
      synchronize: false,
      logging: true
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '../', 'service')
    }),
    LighthouseModule,
    CookieModule,
    UserModule,
    SessionModule,
    MemoryModule,
    AuthModule,
    MpaModule,
    SpaModule,
    ScrapModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
