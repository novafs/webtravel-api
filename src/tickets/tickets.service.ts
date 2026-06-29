import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { randomBytes, randomUUID } from 'crypto';
import { TicketsRepository } from './repositories/tickets.repository';
import { Prisma } from '@prisma/client';

@Injectable()
export class TicketsService {
  constructor(
    private prisma: PrismaService,
    private ticketsRepository: TicketsRepository,
  ) {}

  private generateTicketCode() {
    const random = randomBytes(4).toString('hex').toUpperCase();

    const today = new Date().toISOString().slice(0, 10).replaceAll('-', '');

    return `TKT-${today}-${random}`;
  }

  async generateTickets(
    tx: Prisma.TransactionClient,

    transactionId: string,

    ticketCategoryId: number,

    quantity: number,
  ) {
    const tickets: Prisma.TicketsCreateManyInput[] = [];

    for (let i = 0; i < quantity; i++) {
      tickets.push({
        transactionId,

        ticketCategoryId,

        ticketCode: this.generateTicketCode(),
      });
    }

    return this.ticketsRepository.createMany(tx, tickets);

    // throw new Error('Ticket generation failed');
  }
}
