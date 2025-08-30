'use server';
/**
 * @fileOverview Analyzes custom messages to understand user intent for routing and suggesting actions.
 *
 * - analyzeCustomMessageIntent - Analyzes user messages and returns intent, sentiment, and suggested actions.
 * - AnalyzeCustomMessageIntentInput - The input type for analyzeCustomMessageIntent.
 * - AnalyzeCustomMessageIntentOutput - The return type for analyzeCustomMessageIntent.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCustomMessageIntentInputSchema = z.object({
  message: z.string().describe('The custom message to analyze.'),
});
export type AnalyzeCustomMessageIntentInput = z.infer<typeof AnalyzeCustomMessageIntentInputSchema>;

const AnalyzeCustomMessageIntentOutputSchema = z.object({
  intent: z.string().describe('The identified intent of the message (e.g., request_towels, report_issue).'),
  sentiment: z.string().describe('The sentiment of the message (positive, negative, neutral).'),
  suggestedActions: z.array(z.string()).describe('Suggested quick actions related to the intent (e.g., "Request Towels", "Report Issue").'),
});
export type AnalyzeCustomMessageIntentOutput = z.infer<typeof AnalyzeCustomMessageIntentOutputSchema>;

export async function analyzeCustomMessageIntent(input: AnalyzeCustomMessageIntentInput): Promise<AnalyzeCustomMessageIntentOutput> {
  return analyzeCustomMessageIntentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCustomMessageIntentPrompt',
  input: {schema: AnalyzeCustomMessageIntentInputSchema},
  output: {schema: AnalyzeCustomMessageIntentOutputSchema},
  prompt: `You are a hotel concierge AI. Analyze the following message to understand the user's intent, sentiment, and suggest quick actions.

Message: {{{message}}}

Identify the intent behind the message. Possible intents:
- request_wifi
- request_towels
- request_dental_kit
- request_slippers
- request_comb
- request_shaving_kit
- request_toilet_roll
- request_hair_dryer
- request_water_bottle
- request_iron_and_board
- report_issue
- other

Determine the sentiment of the message (positive, negative, or neutral).

Suggest quick actions that the user might want to take based on their intent. These should be short, human readable strings.

Return the intent, sentiment, and suggested actions in JSON format.

Intent:
Sentiment:
Suggested Actions:`, // Output should follow the schema for AnalyzeCustomMessageIntentOutputSchema
});

const analyzeCustomMessageIntentFlow = ai.defineFlow(
  {
    name: 'analyzeCustomMessageIntentFlow',
    inputSchema: AnalyzeCustomMessageIntentInputSchema,
    outputSchema: AnalyzeCustomMessageIntentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
