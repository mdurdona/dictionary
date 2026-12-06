export class CreateLanguageDto {
  title!: string;
  native_title!: string;
  short_code!: string;
  is_rtl?: boolean;
}
