import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ReviewsRepository } from './repositories/reviews.repository';

@Injectable()
export class ReviewsService {
  constructor(private reviewsRepository: ReviewsRepository) {}

  async createReview(userId: string, dto: CreateReviewDto) {
    const transaction = await this.reviewsRepository.findReviewableTransaction(
      userId,
      dto.locationId,
    );

    if (!transaction) {
      throw new ForbiddenException('No successful transaction');
    }

    // const existingReview = await this.reviewsRepository.findExistingReview(
    //   userId,
    //   dto.locationId,
    // );

    // if (existingReview) {
    //   throw new BadRequestException('Already reviewed');
    // }

    return this.reviewsRepository.create({
      userId,

      locationId: dto.locationId,

      transactionId: transaction.id,

      cleanlinessRate: dto.cleanlinessRate,
      accuracyRate: dto.accuracyRate,
      checkInRate: dto.checkInRate,
      communicationRate: dto.communicationRate,
      locationRate: dto.locationRate,
      economyRate: dto.economyRate,

      comment: dto.comment,
    });
  }
}
