import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { paymentStatus, Prisma } from '@prisma/client';

@Injectable()
export class TransactionsRepository {
  constructor(private prisma: PrismaService) {}

  findById(id: string) {
    return this.prisma.transactions.findUnique({
      where: {
        id,
      },

      include: {
        user: true,
        ticketCategory: true,
      },
    });
  }

  create(data: any) {
    return this.prisma.transactions.create({
      data,
    });
  }

  updateStatus(
    tx: Prisma.TransactionClient,

    id: string,

    status: any,
  ) {
    return tx.transactions.update({
      where: {
        id,
      },

      data: {
        paymentStatus: status,

        paidAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }

  updateStatusOutsideTransaction(id: string, status: paymentStatus) {
    return this.prisma.transactions.update({
      where: {
        id,
      },
      data: {
        paymentStatus: status,
      },
    });
  }
}
