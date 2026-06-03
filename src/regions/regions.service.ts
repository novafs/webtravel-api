import { Injectable } from '@nestjs/common';
import { CreateRegionDto } from './dto/create-region.dto';
import { UpdateRegionDto } from './dto/update-region.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RegionsService {
  constructor(private prisma: PrismaService) {}

  create(createRegionDto: CreateRegionDto) {
    return this.prisma.regions.create({
      data: createRegionDto,
    });
  }

  findAll() {
    return this.prisma.regions.findMany({
      include: {
        locations: true,
      }
    });
  }

  findOne(id: number) {
    return this.prisma.regions.findUnique({
      where: { id },
      include: {
        locations: true,
      }
    });
  }

  update(id: number, updateRegionDto: UpdateRegionDto) {
    return this.prisma.regions.update({
      where: { id },
      data: {
        updatedAt: new Date(),
        ...updateRegionDto,
      }
    });
  }

  remove(id: number) {
    return this.prisma.regions.delete({
      where: { id }
    });
  }
}
