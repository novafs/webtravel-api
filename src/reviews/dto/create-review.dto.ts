export class CreateReviewDto {
    comment: string;

    cleanlinessRate: number;
    accuracyRate: number;
    checkInRate: number;
    communicationRate: number;
    locationRate: number;
    economyRate: number;
    averageRate: number;

    createdAt?: Date;
    updatedAt?: Date;

    userId: string;
    locationId: number;
    transactionId: string;
}
