import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  create(createRoleDto: CreateRoleDto) {
    return this.prisma.roles.create({
      data: {
        name: createRoleDto.name,
        createdAt: new Date(),
        permissions: createRoleDto.permissionIds
          ? {
              connect: createRoleDto.permissionIds.map((id) => ({ id })),
            }
          : undefined,
      },
    });
  }

  findAll() {
    return this.prisma.roles.findMany({
      include: {
        permissions: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    return this.prisma.roles.findUnique({
      where: { id },
      include: {
        permissions: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  update(id: number, updateRoleDto: UpdateRoleDto) {
    return this.prisma.roles.update({
      where: { id },
      data: {
        name: updateRoleDto.name,
        updatedAt: new Date(),
        permissions: updateRoleDto.permissionIds
          ? {
              set: 
              updateRoleDto.permissionIds.map((id) => ({ id })),
            }
          : undefined,
      },
    });
  }

  remove(id: number) {
    return this.prisma.roles.delete({
      where: { id },
    });
  }
}
