export class CreateCategoryDto {
  language_id!: number;
  title!: string;
  description?: string;
  is_mutually_exclusive?: boolean;
  position?: number;
}