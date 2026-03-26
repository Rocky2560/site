'use server';

/**
 * @fileOverview Contact form processing flow for Pioneer Oven.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';


// --- CHANGE YOUR EMAIL ADDRESS HERE ---
const COMPANY_EMAIL = "sudipmanandhar2560@gmail.com";

const ContactInquirySchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

export type ContactInquiryInput = z.infer<typeof ContactInquirySchema>;

const ContactInquiryOutputSchema = z.object({
  success: z.boolean(),
  confirmationMessage: z.string(),
});

export type ContactInquiryOutput = z.infer<typeof ContactInquiryOutputSchema>;

/**
 * Processes a contact form inquiry.
 * In a production app, this would use a service like Resend or SendGrid to send the email.
 * For this prototype, we simulate sending to hello@pioneeroven.com and use GenAI for a receipt message.
 */
export async function processContactInquiry(input: ContactInquiryInput): Promise<ContactInquiryOutput> {
  return contactInquiryFlow(input);
}

const contactInquiryFlow = ai.defineFlow(
  {
    name: 'contactInquiryFlow',
    inputSchema: ContactInquirySchema,
    outputSchema: ContactInquiryOutputSchema,
  },
  async (input) => {
    // Simulation: In reality, we would call an email API here.
    console.log(`[EMAIL SIMULATION] To: ${COMPANY_EMAIL}`);
    console.log(`[EMAIL SIMULATION] From: ${input.name} <${input.email}>`);
    console.log(`[EMAIL SIMULATION] Subject: ${input.subject}`);
    console.log(`[EMAIL SIMULATION] Body: ${input.message}`);

    const prompt = ai.definePrompt({
      name: 'contactAcknowledgementPrompt',
      input: { schema: ContactInquirySchema },
      output: { schema: z.object({ message: z.string() }) },
      prompt: `You are the friendly owner of Pioneer Oven, a rustic take-and-bake pizza shop in Cripple Creek, CO.
      A customer named {{name}} just sent an inquiry.
      Subject: {{subject}}
      Message: {{message}}
      
      Generate a short, friendly confirmation message (1-2 sentences) thanking them and letting them know we've received their email at ${COMPANY_EMAIL} and will get back to them soon.`,
    });

    try {
      const { output } = await prompt(input);
      return {
        success: true,
        confirmationMessage: output?.message || "Thanks! We've received your inquiry and will be in touch soon.",
      };
    } catch (error) {
      console.error("Genkit error:", error);
      return {
        success: true, // Still returning true for the prototype flow
        confirmationMessage: `Thanks! Your message has been sent to ${COMPANY_EMAIL} and we'll get back to you soon.`,
      };
    }
  }
);
