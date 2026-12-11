import { Global, Module } from '@nestjs/common';
import { PrismaService } from 'data/providers/db/prismaService';
import { MapperRepositoryModule } from 'data/mapper/mapper.module';
import { UserRepository } from '../db/userRepository';
import { CustomerRepository } from '../db/customerRepository';
import { ContractRepository } from '../db/contractRepository';
import { AuditLogRepository } from '../db/auditLogRepository';
import { AuthRepository } from '../db/authRepository';

@Global()
@Module({
  imports: [MapperRepositoryModule],

  providers: [PrismaService, UserRepository, CustomerRepository, ContractRepository, AuditLogRepository, AuthRepository],
  exports: [PrismaService, UserRepository, CustomerRepository, ContractRepository, AuditLogRepository, AuthRepository],
})
export class DBModule {}
