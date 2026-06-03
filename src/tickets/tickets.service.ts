import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  create(createTicketDto: CreateTicketDto) {
    return this.prisma.tickets.create({
      data: {
        ticketCode: createTicketDto.ticketCode,
        createdAt: createTicketDto.createdAt,
        ticketCategory: {
          connect: { id: createTicketDto.ticketCategoryId },
        },
        transaction: {
          connect: { id: createTicketDto.transactionId },
        },
      },
    });
  }

  findAll() {
    return this.prisma.tickets.findMany({
      include: {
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
      },
    });
  }

  findOne(id: string) {
    return this.prisma.tickets.findUnique({
      where: { id },
      include: {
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
      },
    });
  }

  update(id: string, updateTicketDto: UpdateTicketDto) {
    return this.prisma.tickets.update({
      where: { id },
      data: {
        ticketCode: updateTicketDto.ticketCode,
        updatedAt: new Date(),
      },
    });
  }

  remove(id: string) {
    return this.prisma.tickets.delete({
      where: { id },
    });
  }
}
