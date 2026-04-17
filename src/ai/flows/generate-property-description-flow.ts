'use server';
/**
 * @fileOverview A Genkit flow for generating compelling and unique property descriptions.
 *
 * - generatePropertyDescription - A function that handles the generation of a property description.
 * - GeneratePropertyDescriptionInput - The input type for the generatePropertyDescription function.
 * - GeneratePropertyDescriptionOutput - The return type for the generatePropertyDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePropertyDescriptionInputSchema = z.object({
  location: z
    .string()
    .describe('The geographical location of the property (e.g., city, district, nearby landmarks).'),
  areaSize: z.number().describe('The total area of the property.'),
  areaUnit: z
    .string()
    .describe('The unit of area measurement (e.g., "acres", "sq ft", "hectares", "sq meters").'),
  propertyType: z
    .string()
    .describe(
      'The type of land property (e.g., "residential plot", "agricultural land", "commercial site", "industrial plot").'
    ),
  featuresAndAmenities: z
    .string()
    .describe(
      'A comma-separated list of key features and amenities of the property or surrounding area (e.g., "near highway", "water access", "electricity available", "schools nearby", "mountain views").'
    ),
  sellingPoints: z
    .string()
    .optional()
    .describe('Additional unique selling points or highlights of the property.'),
  targetAudience: z
    .string()
    .optional()
    .describe('The ideal buyer for this property (e.g., "developers", "farmers", "families looking to build a home").'),
  investmentPotential: z
    .string()
    .optional()
    .describe('Information about the investment potential or future development in the area.'),
});
export type GeneratePropertyDescriptionInput = z.infer<
  typeof GeneratePropertyDescriptionInputSchema
>;

const GeneratePropertyDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling and unique property description.'),
});
export type GeneratePropertyDescriptionOutput = z.infer<
  typeof GeneratePropertyDescriptionOutputSchema
>;

export async function generatePropertyDescription(
  input: GeneratePropertyDescriptionInput
): Promise<GeneratePropertyDescriptionOutput> {
  return generatePropertyDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePropertyDescriptionPrompt',
  input: {schema: GeneratePropertyDescriptionInputSchema},
  output: {schema: GeneratePropertyDescriptionOutputSchema},
  prompt: `You are an expert real estate copywriter specializing in creating compelling and unique descriptions for land properties. Your goal is to attract potential buyers by highlighting the most valuable aspects of the land.

Generate a detailed property description based on the following information:

Location: {{{location}}}
Area Size: {{{areaSize}}} {{{areaUnit}}}
Property Type: {{{propertyType}}}
Features and Amenities: {{{featuresAndAmenities}}}
{{#if sellingPoints}}
Unique Selling Points: {{{sellingPoints}}}
{{/if}}
{{#if targetAudience}}
Ideal for: {{{targetAudience}}}
{{/if}}
{{#if investmentPotential}}
Investment Potential: {{{investmentPotential}}}
{{/if}}

Craft a description that is:
- Engaging and persuasive.
- Highlights the benefits and potential of the property.
- Uses vivid language.
- Creates a sense of opportunity.
- Aim for a professional yet inviting tone.`,
});

const generatePropertyDescriptionFlow = ai.defineFlow(
  {
    name: 'generatePropertyDescriptionFlow',
    inputSchema: GeneratePropertyDescriptionInputSchema,
    outputSchema: GeneratePropertyDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
