import { Injectable } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  create(createReviewDto: CreateReviewDto) {
    return this.prisma.reviews.create({
      data: {
        comment: createReviewDto.comment,
        cleanlinessRate: createReviewDto.cleanlinessRate,
        accuracyRate: createReviewDto.accuracyRate,
        checkInRate: createReviewDto.checkInRate,
        communicationRate: createReviewDto.communicationRate,
        locationRate: createReviewDto.locationRate,
        economyRate: createReviewDto.economyRate,
        averageRate: createReviewDto.averageRate,
        createdAt: createReviewDto.createdAt,
        user: {
          connect: { id: createReviewDto.userId }
        },
        location: {
          connect: { id: createReviewDto.locationId }
        },
        transaction: {
          connect: { id: createReviewDto.transactionId }
        },
      },
    });
  }

  findAll() {
    return this.prisma.reviews.findMany({
      include: {
        user: {
          select: {
            name: true,
          },
        },
        location: {
          select: {
            title: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    return this.prisma.reviews.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            name: true,
          },
        },
        location: {
          select: {
            title: true,
          },
        },
      },
    });
  }

  update(id: number, updateReviewDto: UpdateReviewDto) {
    return this.prisma.reviews.update({
      where: { id },
      data: {
        comment: updateReviewDto.comment,
        cleanlinessRate: updateReviewDto.cleanlinessRate,
        accuracyRate: updateReviewDto.accuracyRate,
        checkInRate: updateReviewDto.checkInRate,
        communicationRate: updateReviewDto.communicationRate,
        locationRate: updateReviewDto.locationRate,
        economyRate: updateReviewDto.economyRate,
        averageRate: updateReviewDto.averageRate,
        updatedAt: new Date(),
      },
      include: {
        user: {
          select: {
            name: true,
          },
        },
        location: {
          select: {
            title: true,
          },
        },
      },
    });
  }

  remove(id: number) {
    return this.prisma.reviews.delete({
      where: { id },
    });
  }
}
