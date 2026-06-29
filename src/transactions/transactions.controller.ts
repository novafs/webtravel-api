import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { Public } from 'src/auth/decorators/public.decorator';
import { TransactionSuccessOrchestrator } from './orchestrators/transaction-success.orchestrator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { CurrentUserType } from '../auth/types/current-user.type';

@Controller('transactions')
export class TransactionsController {
  constructor(
    private readonly transactionsService: TransactionsService,
    private transactionSuccessOrchestrator: TransactionSuccessOrchestrator,
  ) {}

  @Post()
  create(
    @CurrentUser() user: CurrentUserType,
    @Body()
    dto: CreateTransactionDto,
  ) {
    return this.transactionsService.createTransaction(user.id, dto);
  }

  @Post(':id/callback')
  paymentCallback(
    @Param('id')
    transactionId: string,
  ) {
    return this.transactionSuccessOrchestrator.execute(transactionId);
  }
}
