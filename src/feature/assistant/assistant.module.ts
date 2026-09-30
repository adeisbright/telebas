import { Module } from '@nestjs/common';
import { AssistantService } from './assistant.service';
import { ConfigService } from '@nestjs/config';
import { TelegramService } from '../telegram/telegram.service';
import { TelegramModule } from '../telegram/telegram.module';
import { Paystack } from '../payment/paystack';
import { AssistantServiceV2 } from './assitance.service.v2';
import { AiClient } from './aiclient.service';
import { PaystackTools } from './paystacktools.service';
import { ToolExecutor } from './toolexecutor';

@Module({
  imports: [TelegramModule],
  providers: [
    AssistantService,
    ConfigService,
    Paystack,
    TelegramService,
    AssistantServiceV2,
    AiClient,
    PaystackTools,
    ToolExecutor,
  ],
  exports: [AssistantService, AssistantServiceV2],
})
export class AssistantModule {}
