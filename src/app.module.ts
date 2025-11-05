import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { GraphQLError } from 'graphql';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: false,
      formatError: (error: GraphQLError) => {
        // Remove stack trace and sensitive information from GraphQL errors
        const { message, extensions } = error;
        const code =
          typeof extensions?.code === 'string'
            ? extensions.code
            : 'INTERNAL_SERVER_ERROR';
        const statusCode =
          typeof extensions?.statusCode === 'number'
            ? extensions.statusCode
            : undefined;

        return {
          message,
          extensions: {
            code,
            ...(statusCode !== undefined && { statusCode }),
          },
        };
      },
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
