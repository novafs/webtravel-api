export class CreateTicketDto {
    ticketCode: string;
    
    createdAt?: Date;
    updatedAt?: Date;

    ticketCategoryId: number;
    transactionId: string;
}
