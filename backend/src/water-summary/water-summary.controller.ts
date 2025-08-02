import { Controller, Get, Param } from '@nestjs/common';
import { WaterLogService } from '../water-log/water-log.service';

@Controller('water-summary')
export class WaterSummaryController {
  constructor(private readonly waterLogService: WaterLogService) {}

  @Get(':userId')
  async getWeeklySummary(@Param('userId') userId: string) {
    return this.waterLogService.getSummary(userId);
  }
}
