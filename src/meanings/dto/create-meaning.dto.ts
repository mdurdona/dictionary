export class CreateMeaningDto {
  word_id!: number;
  short_value?: string;
  value!: string;
  normalized_value?: string;
  notes?: string;
  position?: number;
}