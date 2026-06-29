import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  async sendTransactionSuccess(email: string, transactionCode: string) {
    console.log(
      `[SUCCESS] ${email}
Transaction: ${transactionCode}`,
    );
  }
}
