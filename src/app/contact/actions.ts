"use server";

import { z } from "zod";
import { analyzeContactFormMessage, AnalyzeContactFormMessageOutput } from "@/ai/flows/contact-form-analyzer";

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10),
});

type State = {
  type: "idle" | "success" | "error";
  message: string;
  analysis: AnalyzeContactFormMessageOutput | null;
};

export async function handleContactForm(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      type: "error",
      message: "Invalid form data. Please check your inputs.",
      analysis: null,
    };
  }

  try {
    const analysisResult = await analyzeContactFormMessage({
      message: validatedFields.data.message,
    });
    
    // Here you would typically save the form data and analysis to Firestore
    // e.g., await db.collection('contacts').add({ ...validatedFields.data, analysis: analysisResult });

    return {
      type: "success",
      message: "Form submitted and analyzed successfully.",
      analysis: analysisResult,
    };
  } catch (error) {
    console.error("Error analyzing contact form:", error);
    return {
      type: "error",
      message: "An error occurred while analyzing your message. Please try again.",
      analysis: null,
    };
  }
}
