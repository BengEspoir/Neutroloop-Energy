import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { HealthModule } from './modules/health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { HouseholdsModule } from './modules/households/households.module';
import { PartnersModule } from './modules/partners/partners.module';
import { WastePickupsModule } from './modules/waste-pickups/waste-pickups.module';
import { DriversModule } from './modules/drivers/drivers.module';
import { ProcessingPlantsModule } from './modules/processing-plants/processing-plants.module';
import { GasInventoryModule } from './modules/gas-inventory/gas-inventory.module';
import { GasOrdersModule } from './modules/gas-orders/gas-orders.module';
import { StationsModule } from './modules/stations/stations.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { RewardsModule } from './modules/rewards/rewards.module';
import { ReportsModule } from './modules/reports/reports.module';

@Module({
  imports: [
    DatabaseModule,
    HealthModule,
    AuthModule,
    UsersModule,
    HouseholdsModule,
    PartnersModule,
    WastePickupsModule,
    DriversModule,
    ProcessingPlantsModule,
    GasInventoryModule,
    GasOrdersModule,
    StationsModule,
    PaymentsModule,
    RewardsModule,
    ReportsModule
  ]
})
export class AppModule {}
