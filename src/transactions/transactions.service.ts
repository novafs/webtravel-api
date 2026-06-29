import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { TransactionsRepository } from './repositories/transactions.repository';
import { randomBytes } from 'crypto';
import { Prisma } from '@prisma/client';
import { TicketsService } from 'src/tickets/tickets.service';
import { CurrentUserType } from 'src/auth/types/current-user.type';

@Injectable()
export class TransactionsService {
  constructor(
    private prisma: PrismaService,
    private transactionsRepository: TransactionsRepository,
    private ticketService: TicketsService,
  ) {}

  private readonly TAX_RATE = 0.11;

  private generateTransactionCode() {
    const random = randomBytes(3).toString('hex').toUpperCase();

    const today = new Date().toISOString().slice(0, 10).replaceAll('-', '');

    return `TRX-${today}-${random}`;
  }

  private generateExpiredAt() {
    const expiredAt = new Date();

    expiredAt.setMinutes(expiredAt.getMinutes() + 30);

    return expiredAt;
  }

  async createTransaction(userId: string, dto: CreateTransactionDto) {
    /*
     * CATEGORY
     */

    const category = await this.prisma.ticketCategories.findUnique({
      where: {
        id: dto.ticketCategoryId,
      },
    });

    if (!category) {
      throw new NotFoundException('Ticket category not found');
    }

    const subtotal = Number(category.price) * dto.quantity;
    const tax = subtotal * this.TAX_RATE;
    const total = subtotal + tax;

    return this.transactionsRepository.create({
      userId,

      ticketCategoryId: dto.ticketCategoryId,

      quantity: dto.quantity,

      code: this.generateTransactionCode(),

      externalId: crypto.randomUUID(),

      checkoutLink: 'https://checkout.example.com/temp123',

      paymentMethod: 'QRIS',

      paymentStatus: 'PENDING',

      validationToken: crypto.randomUUID(),

      tax: new Prisma.Decimal(tax),

      total: new Prisma.Decimal(total),

      expiredAt: this.generateExpiredAt(),
    });
  }
}
