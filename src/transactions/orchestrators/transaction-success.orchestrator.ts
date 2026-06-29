import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { TransactionsService } from '../transactions.service';
import { TicketsService } from 'src/tickets/tickets.service';
import { TransactionsRepository } from '../repositories/transactions.repository';
import { NotificationsService } from 'src/notifications/notifications.service';
import { paymentStatus } from '@prisma/client';

@Injectable()
export class TransactionSuccessOrchestrator {
  constructor(
    private prisma: PrismaService,

    private transactionRepository: TransactionsRepository,

    private ticketsService: TicketsService,

    private notificationsService: NotificationsService,
  ) {}

  async execute(transactionId: string) {
    const transaction =
      await this.transactionRepository.findById(transactionId);

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    if (transaction.paymentStatus !== 'PENDING') {
      throw new BadRequestException('Transaction already processed');
    }

    if (transaction.expiredAt && transaction.expiredAt < new Date()) {
      await this.transactionRepository.updateStatusOutsideTransaction(
        transaction.id,
        paymentStatus.EXPIRED,
      );

      throw new BadRequestException('Transaction expired');
    }

    await this.prisma.$transaction(async (tx) => {
      await this.transactionRepository.updateStatus(
        tx,

        transaction.id,

        paymentStatus.SUCCESS,
      );

      await this.ticketsService.generateTickets(
        tx,

        transaction.id,

        transaction.ticketCategoryId,

        transaction.quantity,
      );
    });

    await this.notificationsService.sendTransactionSuccess(
      transaction.user.email,
      transaction.code,
    );

    return {
      success: true,
    };
  }
}
