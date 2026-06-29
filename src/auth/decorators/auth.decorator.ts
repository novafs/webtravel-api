import {
  applyDecorators,
  UseGuards,
} from '@nestjs/common';

import {
  Permissions,
} from './permissions.decorator';

import {
  PermissionGuard,
} from '../guards/permission.guard';

export function Auth(
  ...permissions:string[]
){
  return applyDecorators(
    Permissions(
      ...permissions,
    ),

    UseGuards(
      PermissionGuard,
    ),
  );
}