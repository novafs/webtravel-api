import { Injectable } from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class LocationsService {
  constructor(private prisma: PrismaService) {}

  create(createLocationDto: CreateLocationDto) {
    return this.prisma.locations.create({
      data: {
        title: createLocationDto.title,

        category: {
          connect: { id: createLocationDto.categoryId },
        },

        region: {
          connect: { id: createLocationDto.regionId },
        },

        imageUrl: createLocationDto.imageUrl,
        description: createLocationDto.description,
        officeHours: createLocationDto.officeHours,
        phone: createLocationDto.phone,
        address: createLocationDto.address,
        latitude: createLocationDto.latitude,
        longitude: createLocationDto.longitude,
        createdAt: createLocationDto.createdAt,
      },
    });
  }

  findAll() {
    return this.prisma.locations.findMany({
      include: {
        region: {
          select: {
            name: true,
          },
        },
        category: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    return this.prisma.locations.findUnique({
      where: { id },
      include: {
        region: {
          select: {
            name: true,
          },
        },
        category: {
          select: {
            name: true,
          },
        },
        ticketCategories: {
          select: {
            name: true,
            price: true,
          },
        },
        reviews: {
          select: {
            cleanlinessRate: true,
            accuracyRate: true,
            checkInRate: true,
            communicationRate: true,
            locationRate: true,
            economyRate: true,
            comment: true,
          },
        },
      },
    });
  }

  update(id: number, updateLocationDto: UpdateLocationDto) {
    return this.prisma.locations.update({
      where: { id },
      data: {
        title: updateLocationDto.title,

        category: updateLocationDto.categoryId
          ? {
              connect: { id: updateLocationDto.categoryId },
            }
          : undefined,

        region: updateLocationDto.regionId
          ? {
              connect: { id: updateLocationDto.regionId },
            }
          : undefined,

        imageUrl: updateLocationDto.imageUrl,
        description: updateLocationDto.description,
        officeHours: updateLocationDto.officeHours,
        phone: updateLocationDto.phone,
        address: updateLocationDto.address,
        latitude: updateLocationDto.latitude,
        longitude: updateLocationDto.longitude,
        updatedAt: new Date(),
      },
    });
  }

  remove(id: number) {
    return this.prisma.locations.delete({
      where: { id },
    });
  }

  findByCategory(categoryId: number) {
    return this.prisma.locations.findMany({
      where: { categoryId },
      include: {
        region: {
          select: {
            name: true,
          },
        },
        category: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  findByRegion(regionId: number) {
    return this.prisma.locations.findMany({
      where: { regionId },
      include: {
        region: {
          select: {
            name: true,
          },
        },
        category: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  advancedSearch(keyword: string, page: number) {
    const limit = 15;

    return this.prisma.locations.findMany({
      where: {
        title: {
          contains: keyword,
        },
      },

      orderBy: {
        createdAt: 'desc',
      },

      take: limit,

      skip: (page - 1) * limit,

      include: {
        region: {
          select: {
            name: true,
          },
        },
        category: {
          select: {
            name: true,
          },
        },
      },
    });
  }
}
