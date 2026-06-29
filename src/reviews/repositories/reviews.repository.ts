import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { paymentStatus } from '@prisma/client';

@Injectable()
export class ReviewsRepository {
  constructor(private prisma: PrismaService) {}

  findReviewableTransaction(userId: string, locationId: number) {
    return this.prisma.transactions.findFirst({
      where: {
        userId,
        paymentStatus: paymentStatus.SUCCESS,
        ticketCategory: {
          locationId,
        },
        review: null,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // findSuccessfulTransaction(userId: string, locationId: number) {
  //   return this.prisma.transactions.findFirst({
  //     where: {
  //       userId,
  //       paymentStatus: paymentStatus.SUCCESS,
  //       ticketCategory: {
  //         locationId,
  //       },
  //       review: null,
  //     },
  //     orderBy: {
  //       createdAt: 'desc',
  //     },
  //   });
  // }

  create(data: any) {
    return this.prisma.reviews.create({
      data,
    });
  }
}
