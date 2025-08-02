import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { WaterLogService } from './water-log/water-log.service';
import { WaterLogController } from './water-log/water-log.controller';
import { WaterSummaryController } from './water-summary/water-summary.controller';

@Module({
  imports: [],
  controllers: [WaterLogController, WaterSummaryController],
  providers: [PrismaService, WaterLogService],
})
export class AppModule {}
