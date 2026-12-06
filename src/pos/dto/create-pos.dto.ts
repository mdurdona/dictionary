export class CreatePosDto {
  language_id!: number;
  title!: string;
  short_title?: string;
  description?: string;
  position?: number;
}
