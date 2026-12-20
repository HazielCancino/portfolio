import { tool } from 'ai';
import { z } from 'zod';

export const getExperience = tool({
  description:
    'Displays Haziel Cancino’s structured work experience and leadership timeline (Tenaris TAMSA, TecnoSoluciones Veracruz, CUEJ, University Systems Club). Use when the user asks about work experience, career timeline, jobs, or leadership.',
  parameters: z.object({}),
  execute: async () => {
    return 'Here is Haziel’s work experience and leadership timeline (shown above).';
  },
});
