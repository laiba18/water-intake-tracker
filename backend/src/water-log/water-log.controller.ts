import { Body, Controller, Post } from '@nestjs/common';
import { WaterLogService } from './water-log.service';

@Controller('water-log')
export class WaterLogController {
  constructor(private readonly waterLogService: WaterLogService) {}

  @Post()
  async upsertWaterLog(@Body() body: { userId: string; date: string; intakeMl: number }) {
    return this.waterLogService.upsertLog(body.userId, body.date, body.intakeMl);
  }
}
