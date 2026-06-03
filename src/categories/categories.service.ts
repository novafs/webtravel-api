import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  create(createCategoryDto: CreateCategoryDto) {
    return this.prisma.categories.create({
      data: createCategoryDto
    });
  }

  findAll() {
    return this.prisma.categories.findMany({});
  }

  findOne(id: number) {
    return this.prisma.categories.findUnique({
      where: { id },
      include: {
        locations: {
          select: {
            title: true,
          },
        },
      },
    });
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    return this.prisma.categories.update({
      where: { id },
      data: {
        updatedAt: new Date(),
        ...updateCategoryDto
      },
    });
  }

  remove(id: number) {
    return this.prisma.categories.delete({
      where: { id },
    });
  }
}
