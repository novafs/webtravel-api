export class CreateLocationDto {
    title: string;
    imageUrl: string;
    description: string;
    officeHours: string;
    phone: string;
    address: string;
    latitude?: number;
    longitude?: number;
    createdAt: Date;
    updatedAt?: Date;

    categoryId: number;
    regionId: number;
}
