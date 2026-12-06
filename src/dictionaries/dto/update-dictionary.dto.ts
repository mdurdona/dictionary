export class UpdateDictionaryDto {
  title?: string;
  description?: string;
  source_language_id?: number;
  target_language_id?: number;
  is_active?: boolean;
}