import { Injectable } from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  create(createTransactionDto: CreateTransactionDto) {
    return this.prisma.transactions.create({
      data: {
        code: createTransactionDto.code,
        externalId: createTransactionDto.externalId,
        validationToken: createTransactionDto.validationToken,
        checkoutLink: createTransactionDto.checkoutLink,
        paymentMethod: createTransactionDto.paymentMethod,
        paymentStatus: createTransactionDto.paymentStatus,
        quantity: createTransactionDto.quantity,
        tax: createTransactionDto.tax,
        total: createTransactionDto.total,
        createdAt: createTransactionDto.createdAt,
        user: {
          connect: { id: createTransactionDto.userId },
        },
        ticketCategory: {
          connect: { id: createTransactionDto.ticketCategoryId },
        },
      },
    });
  }

  findAll() {
    return this.prisma.transactions.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
        ticketCategory: {
          select: {
            name: true,
            location: {
              select: {
                title: true,
              },
            },
          },
        },
        tickets: true,
        review: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string) {
    return this.prisma.transactions.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
        ticketCategory: {
          select: {
            name: true,
            location: {
              select: {
                title: true,
              },
            },
          },
        },
        tickets: true,
        review: true,
      },
    });
  }

  update(id: string, updateTransactionDto: UpdateTransactionDto) {
    return this.prisma.transactions.update({
      where: { id },
      data: {
        code: updateTransactionDto.code,
        externalId: updateTransactionDto.externalId,
        validationToken: updateTransactionDto.validationToken,
        checkoutLink: updateTransactionDto.checkoutLink,
        paymentMethod: updateTransactionDto.paymentMethod,
        paymentStatus: updateTransactionDto.paymentStatus,
        quantity: updateTransactionDto.quantity,
        tax: updateTransactionDto.tax,
        total: updateTransactionDto.total,
        updatedAt: new Date(),
        user: {
          connect: { id: updateTransactionDto.userId },
        },
        ticketCategory: {
          connect: { id: updateTransactionDto.ticketCategoryId },
        },
      },
    });
  }

  remove(id: string) {
    return this.prisma.transactions.delete({
      where: { id },
    });
  }

  findByUser(userId: string) {
    return this.prisma.transactions.findMany({
      where: { userId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
        ticketCategory: {
          select: {
            name: true,
            location: {
              select: {
                title: true,
              },
            },
          },
        },
        tickets: true,
        review: true,
      },
    });
  }
}
