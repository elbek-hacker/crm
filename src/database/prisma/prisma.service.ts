import { Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
	
	// constructor() {}

	async onModuleInit() {
		await this.$connect()
		Logger.log('✅ Prisma connected')
	}

	async onModuleDestroy() {
		await this.$disconnect()
		Logger.log('❌ Prisma disconnected')
	}
}