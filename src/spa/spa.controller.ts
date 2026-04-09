import { Body, Controller, Get, Post, Render, Res } from '@nestjs/common';
import { Response } from 'express';
import { BaseController } from 'src/base/base.controller';
import { SpaService } from './spa.service';

@Controller('spa')
export class SpaController extends BaseController {

    constructor (
        private readonly spaService: SpaService
    ) {
        super();
    }
}
