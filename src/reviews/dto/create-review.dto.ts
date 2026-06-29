import { IsInt, IsNumber, IsString, Max, Min } from 'class-validator';

export class CreateReviewDto {
  @IsInt()
  locationId: number;

  @IsNumber()
  @Min(1)
  @Max(5)
  cleanlinessRate;

  @IsNumber()
  @Min(1)
  @Max(5)
  accuracyRate;

  @IsNumber()
  @Min(1)
  @Max(5)
  checkInRate;

  @IsNumber()
  @Min(1)
  @Max(5)
  communicationRate;

  @IsNumber()
  @Min(1)
  @Max(5)
  locationRate;

  @IsNumber()
  @Min(1)
  @Max(5)
  economyRate;

  @IsString()
  comment: string;
}
