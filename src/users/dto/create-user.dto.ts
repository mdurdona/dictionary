export class CreateUserDto {
  username!: string;
  first_name!: string;
  last_name!: string;
  gender!: 'male' | 'female';
  birth_date!: Date;
  password!: string;
  profile_image?: string;
  phone_number?: string;
}