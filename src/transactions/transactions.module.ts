import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { TransactionsController } from './transactions.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TransactionsRepository } from './repositories/transactions.repository';
import { TicketsModule } from 'src/tickets/tickets.module';
import { TransactionSuccessOrchestrator } from './orchestrators/transaction-success.orchestrator';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [PrismaModule, TicketsModule, NotificationsModule],
  controllers: [TransactionsController],
  providers: [TransactionsService, TransactionsRepository, TransactionSuccessOrchestrator],
})
export class TransactionsModule {}
