import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { QueryUserDto } from './dto/query-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    try {
      return await this.prisma.users.create({
      data: {
        name: createUserDto.name,
        email: createUserDto.email,
        phone: createUserDto.phone,
        password: createUserDto.password,
        role: {
          connect: { id: createUserDto.roleId? createUserDto.roleId : 2 },
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        role: {
          select: {
            name: true,
          },
        },
      },
    });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('Email already exists');
        }
      }
      throw error;
    }
  }

  findAll(query: QueryUserDto) {
    const {
      page,
      limit,
      search,
    } = query;
    return this.prisma.users.findMany({
      where: search ? {
        email: {
          contains: search,
        },
      } : undefined,
      take: limit,
      skip: (page ? page - 1 : 0) * (limit ? limit : 0),

      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.users.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            name: true,
          },
        },
        transactions: {
          select: {
            code: true,
            ticketCategory: {
              select: {
                location: {
                  select: {
                    title: true,
                  },
                },
                name: true,
                price: true,
              },
            },
            quantity: true,
            total: true,
            paymentMethod: true,
            paymentStatus: true,
            createdAt: true,
            updatedAt: true,
          },
        },
        reviews: {
          select: {
            location: {
              select: {
                title: true,
              },
            },
            averageRate: true,
            comment: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  update(id: string, updateUserDto: UpdateUserDto) {
    return this.prisma.users.update({
      where: { id },
      data: {
        name: updateUserDto.name,
        email: updateUserDto.email,
        phone: updateUserDto.phone,
        password: updateUserDto.password,
        role: {
          connect: { id: updateUserDto.roleId || 2 },
        },
        updatedAt: new Date(),
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  remove(id: string) {
    return this.prisma.users.delete({
      where: { id },
    });
  }

  findByEmail(email: string) {
    return this.prisma.users.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            name: true,
          },
        },
        transactions: {
          select: {
            code: true,
            ticketCategory: {
              select: {
                location: {
                  select: {
                    title: true,
                  },
                },
                name: true,
                price: true,
              },
            },
            quantity: true,
            total: true,
            paymentMethod: true,
            paymentStatus: true,
            createdAt: true,
            updatedAt: true,
          },
        },
        reviews: {
          select: {
            location: {
              select: {
                title: true,
              },
            },
            averageRate: true,
            comment: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });
  }

  search(keyword: string) {
    return this.prisma.users.findMany({
      where: {
        email: {
          contains: keyword,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  paginate(page: number) {
    const limit = 5;

    return this.prisma.users.findMany({
      take: limit,
      skip: (page - 1) * limit,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  advancedSearch(keyword: string, page: number) {
    const limit = 5;

    return this.prisma.users.findMany({
      where: {
        email: {
          contains: keyword,
        },
      },

      orderBy: {
        id: 'desc',
      },

      take: limit,

      skip: (page - 1) * limit,

      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            name: true,
          },
        },
      },
    });
  }
}
