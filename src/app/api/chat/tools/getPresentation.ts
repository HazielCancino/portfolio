import { tool } from 'ai';
import { z } from 'zod';

export const getPresentation = tool({
  description:
    'This tool returns a concise personal introduction of Haziel Cancino. It is used to answer the question "Who are you?" or "Tell me about yourself"',
  parameters: z.object({}),
  execute: async () => {
    return {
      presentation:
        "I'm Haziel Cancino, a Computer Science graduate and Software Engineer from Veracruz, Mexico specializing in Full-Stack development, Applied AI, and Enterprise Automation (currently IT Release Management & Automation Trainee at Tenaris TAMSA).",
    };
  },
});
