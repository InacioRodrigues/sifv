import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './infrastructure/auth/auth.module';
import { UserModule } from './application/modules/user.module';
import { ClientModule } from './application/modules/client.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './infrastructure/database/prisma.module';
import { ProductModule } from './application/modules/product.module';
import { SaleModule } from './application/modules/sale.module';
import { InvoiceModule } from './application/modules/invoice.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UserModule,
    ClientModule,
    ProductModule,
    SaleModule,
    InvoiceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
