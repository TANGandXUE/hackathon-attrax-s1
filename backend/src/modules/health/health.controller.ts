import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  /**
   * Liveness / readiness probe.
   * Returns service identity and current timestamp.
   */
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'clouddream-engine-backend',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
