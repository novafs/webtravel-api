export class CreateTransactionDto {
    code: string;
    externalId: string;
    validationToken: string;
    checkoutLink: string;
    paymentMethod: string;
    paymentStatus: string;
    quantity: number;
    tax: number;
    total: number;
    createdAt?: Date;
    updatedAt?: Date;

    userId: string;
    ticketCategoryId: number;
}
