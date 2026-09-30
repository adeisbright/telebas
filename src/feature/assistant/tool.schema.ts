import * as z from 'zod';

export const validateToolName = z.object({
  name: z.enum(['getPlan', 'listPlans']),
});
