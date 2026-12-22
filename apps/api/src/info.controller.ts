import { Controller, Get } from '@nestjs/common';

export interface InfoResponse {
  name: string;
  description: string;
  time: string;
}

@Controller('info')
export class InfoController {
  @Get()
  getInfo(): InfoResponse {
    return {
      name: process.env.INFO_APP_NAME ?? 'racik',
      description: process.env.INFO_APP_DESCRIPTION ?? '',
      time: new Date().toISOString(),
    };
  }
}
