import { paymentStatus } from "@prisma/client";
import { IsInt, IsString, Min } from "class-validator";

export class CreateTransactionDto {
    @IsInt()
    ticketCategoryId: number;
    
    @IsInt()
    @Min(1)
    quantity: number;
}
