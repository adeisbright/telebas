import { Injectable, Logger } from '@nestjs/common';
import { PaystackTools } from './paystacktools.service';
import { ToolNames } from '@/shared/types';

@Injectable()
export class ToolExecutor {
  private readonly logger = new Logger(ToolExecutor.name);

  constructor(private readonly paystackTools: PaystackTools) {}

  getDefinitions() {
    return [...this.paystackTools.definitions()];
  }

  async execute(name: ToolNames, args: unknown) {
    this.logger.log(`Executing tool: ${name}`);
    const toolRegistry = {
      listPlans: () => this.paystackTools.listPlans(),
      getPlan: () => this.paystackTools.getPlan(args),
    };
    if (!toolRegistry.hasOwnProperty(name)) {
      throw new Error(`Unknown tool: ${name}`);
    }
    return toolRegistry[name]();
  }
}
