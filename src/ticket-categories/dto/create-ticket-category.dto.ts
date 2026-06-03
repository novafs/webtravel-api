export class CreateTicketCategoryDto {
    name: string;
    description: string;
    locationId: number;
    price: number;
    createdAt?: Date;
    updatedAt?: Date;
}
