import { Injectable } from '@nestjs/common';
import { ITelegramWebhookMessage } from '@/shared/types/telegram';
import { AssistantServiceV2 } from '../assistant/assitance.service.v2';

@Injectable()
export class ChatService {
  constructor(private readonly assistantService: AssistantServiceV2) {}
  processPrompt(payload: ITelegramWebhookMessage) {
    return this.assistantService.subscriptionAdvisor(payload);
  }
}
