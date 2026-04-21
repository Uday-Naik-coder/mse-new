'use server';
/**
 * @fileOverview A Genkit flow for the Admin Quality Specification Assistant.
 *
 * - adminQualitySpecificationAssistant - A function that assists admins in generating detailed quality specifications and compliance outlines.
 * - AdminQualitySpecificationAssistantInput - The input type for the adminQualitySpecificationAssistant function.
 * - AdminQualitySpecificationAssistantOutput - The return type for the adminQualitySpecificationAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AdminQualitySpecificationAssistantInputSchema = z.object({
  itemName: z
    .string()
    .describe('The name of the item for which to generate quality specifications.'),
  highLevelSpecs: z
    .string()
    .describe('High-level requirements or keywords for the quality specifications.'),
  regulatoryContext: z
    .string()
    .optional()
    .describe(
      'Any specific regulatory bodies or standards (e.g., IS codes, ISO standards) to consider. Defaults to gem.gov.in standards if not provided.'
    ),
});
export type AdminQualitySpecificationAssistantInput = z.infer<
  typeof AdminQualitySpecificationAssistantInputSchema
>;

const AdminQualitySpecificationAssistantOutputSchema = z.object({
  detailedSpecifications: z
    .string()
    .describe(
      'A comprehensive, detailed quality specification document or text, covering material, dimensions, performance, and testing criteria.'
    ),
  keyCompliancePoints: z
    .array(z.string())
    .describe(
      'A list of critical compliance points or regulatory requirements relevant to the item and specifications.'
    ),
  recommendations: z
    .string()
    .optional()
    .describe('Additional recommendations for ensuring product quality and compliance.'),
});
export type AdminQualitySpecificationAssistantOutput = z.infer<
  typeof AdminQualitySpecificationAssistantOutputSchema
>;

export async function adminQualitySpecificationAssistant(
  input: AdminQualitySpecificationAssistantInput
): Promise<AdminQualitySpecificationAssistantOutput> {
  return adminQualitySpecificationAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminQualitySpecificationPrompt',
  input: { schema: AdminQualitySpecificationAssistantInputSchema },
  output: { schema: AdminQualitySpecificationAssistantOutputSchema },
  prompt: `You are an expert in Indian government e-marketplace (gem.gov.in) procurement standards and quality control. Your task is to generate detailed quality specifications and key compliance outlines for a bid item based on high-level input.

Consider the following item and its high-level requirements:

Item Name: {{{itemName}}}
High-level Specifications: {{{highLevelSpecs}}}
{{#if regulatoryContext}}
Specific Regulatory Context: {{{regulatoryContext}}}
{{/if}}

Please generate:
1.  **Detailed Quality Specifications**: A comprehensive document covering material, dimensions, performance, testing criteria, and any relevant Indian Standards (IS codes) or certifications. Structure this as a formal specification.
2.  **Key Compliance Points**: A concise list of crucial regulatory requirements, certifications, or specific clauses from gem.gov.in procurement guidelines that must be adhered to.
3.  **Recommendations** (Optional): Any additional advice or best practices for the Admin to ensure the quality and compliance of this item for MSEs.

Ensure the output is directly usable by the Admin to define requirements for MSEs and adhere to gem.gov.in standards.`,
});

const adminQualitySpecificationAssistantFlow = ai.defineFlow(
  {
    name: 'adminQualitySpecificationAssistantFlow',
    inputSchema: AdminQualitySpecificationAssistantInputSchema,
    outputSchema: AdminQualitySpecificationAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate quality specifications.');
    }
    return output;
  }
);
