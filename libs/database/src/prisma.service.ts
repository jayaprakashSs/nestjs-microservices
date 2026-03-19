import { Injectable, OnModuleInit } from '@nestjs/common';

@Injectable()
export class PrismaService extends Object implements OnModuleInit {
  async onModuleInit() {
    // await this.$connect();
  }
}
