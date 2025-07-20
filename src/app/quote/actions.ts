"use server";

import { z } from "zod";

const quoteFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  projectType: z.string(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10),
});

type State = {
  success: boolean;
  message: string;
};

export async function handleQuoteForm(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = quoteFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    projectType: formData.get("projectType"),
    budget: formData.get("budget"),
    timeline: formData.get("timeline"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid form data. Please check your inputs.",
    };
  }
  
  try {
    // Here you would typically save the form data to Firestore
    // e.g., await db.collection('quotes').add(validatedFields.data);
    
    return {
      success: true,
      message: "Quote request submitted successfully!",
    };
  } catch (error) {
    console.error("Error submitting quote form:", error);
    return {
      success: false,
      message: "An error occurred. Please try again.",
    };
  }
}
