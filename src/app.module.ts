import { LanguagesModule } from './languages/languages.module';
import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { PermissionsModule } from './permissions/permissions.module';
import { AuthModule } from './auth/auth.module';
import { PosModule } from './pos/pos.module';
import { CategoriesModule } from './categories/categories.module';
import { PropertiesModule } from './properties/properties.module';
import { DictionariesModule } from './dictionaries/dictionaries.module';
import { WordsModule } from './words/words.module';
import { MeaningsModule } from './meanings/meanings.module';
import { ExamplesModule } from './examples/examples.module';
import { PronunciationCategoriesModule } from './pronunciation-categories/pronunciation-categories.module';
import { PronunciationsModule } from './pronunciations/pronunciations.module';


@Module({
  imports: [
  PrismaModule,
  UsersModule,
  RolesModule,
  PermissionsModule,
  AuthModule,
  LanguagesModule,
  PosModule,
  CategoriesModule,
  PropertiesModule,
  DictionariesModule,
  WordsModule,
  MeaningsModule,
  ExamplesModule,
  PronunciationCategoriesModule,
  PronunciationsModule,
  ],
  providers: [],
})
export class AppModule {}
