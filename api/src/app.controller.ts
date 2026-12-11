import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return {
      status: 'ok',
      service: 'fieldnotes-library-api',
      timestamp: new Date().toISOString(),
    };
  }
}
