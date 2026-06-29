import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TicketsRepository } from './repositories/tickets.repository';

@Module({
  imports: [PrismaModule],
  providers: [TicketsService, TicketsRepository],
  exports: [TicketsService],
})
export class TicketsModule {}
