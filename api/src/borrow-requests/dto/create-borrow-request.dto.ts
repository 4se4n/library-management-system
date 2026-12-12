import { ArrayNotEmpty, IsArray, IsDateString, IsInt, IsOptional } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsOptional()
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  bookIds?: number[];

  @IsOptional()
  @IsInt()
  bookId?: number;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}