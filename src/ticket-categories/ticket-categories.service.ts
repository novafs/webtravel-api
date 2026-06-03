import { Injectable } from '@nestjs/common';
import { CreateTicketCategoryDto } from './dto/create-ticket-category.dto';
import { UpdateTicketCategoryDto } from './dto/update-ticket-category.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TicketCategoriesService {
    constructor(private prisma: PrismaService) {}
  
  create(createTicketCategoryDto: CreateTicketCategoryDto) {
    return this.prisma.ticketCategories.create({
      data: {
        name: createTicketCategoryDto.name,
        description: createTicketCategoryDto.description,
        location: {
          connect: { id: createTicketCategoryDto.locationId }
        },
        price: createTicketCategoryDto.price,
        createdAt: createTicketCategoryDto.createdAt,
      },
    });
  }

  findAll() {
    return this.prisma.ticketCategories.findMany({
      include: {
        location: {
          select: {
            title: true,
          },
        },
      }
    });
  }

  findOne(id: number) {
    return this.prisma.ticketCategories.findUnique({
      where: { id },
      include: {
        location: {
          select: {
            title: true,
          },
        },
      }
    });
  }

  update(id: number, updateTicketCategoryDto: UpdateTicketCategoryDto) {
    return this.prisma.ticketCategories.update({
      where: { id },
      data: {
        name: updateTicketCategoryDto.name,
        description: updateTicketCategoryDto.description,
        location: updateTicketCategoryDto.locationId ? {
          connect: { id: updateTicketCategoryDto.locationId }
        } : undefined,
        price: updateTicketCategoryDto.price,
        updatedAt: new Date(),
      },
      include: {
        location: {
          select: {
            title: true,
          },
        },
      },
    });
  }

  remove(id: number) {
    return this.prisma.ticketCategories.delete({
      where: { id },
      include: {
        location: {
          select: {
            title: true,
          },
        },
      },
    });
  }

  findByLocation(locationId: number) {
    return this.prisma.ticketCategories.findMany({
      where: { locationId },
    });
  }
}
