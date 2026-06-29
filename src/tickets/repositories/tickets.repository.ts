import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TicketsRepository {
  constructor(private prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.tickets.create({
      data,
    });
  }

  createMany(
    tx: Prisma.TransactionClient,

    data: any[],
  ) {
    return tx.tickets.createMany({
      data,
    });
  }

  findByTransactionId(transactionId: string) {
    return this.prisma.tickets.findMany({
      where: {
        transactionId,
      },
    });
  }
}
