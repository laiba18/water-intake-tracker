import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class WaterLogService {
  constructor(private prisma: PrismaService) {}

  async upsertLog(userId: string, date: string, intakeMl: number) {
    return this.prisma.waterLog.upsert({
      where: {
        userId_date: { userId, date },
      },
      update: { intakeMl },
      create: { userId, date, intakeMl },
    });
  }

  async getSummary(userId: string) {
    return this.prisma.$queryRaw<
      {
        date: string;
        totalIntake: number;
        percentageOfGoal: number;
      }[]
    >`
      SELECT
        date,
        intakeMl AS totalIntake,
        ROUND((intakeMl * 100.0 / 2000), 0) AS percentageOfGoal
      FROM WaterLog
      WHERE userId = ${userId}
        AND date >= DATE('now', '-6 days')
      ORDER BY date ASC
    `;
  }
}
