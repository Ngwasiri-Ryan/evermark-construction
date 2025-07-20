"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, Loader2, Sparkles, Terminal } from "lucide-react";
import { handleContactForm } from "@/app/contact/actions";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const initialState = {
  type: "idle" as "idle" | "success" | "error",
  message: "",
  analysis: null as any,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Send Message
    </Button>
  );
}

export default function ContactForm() {
  const [state, formAction] = useFormState(handleContactForm, initialState);
  const { register, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  if (state.type === 'success' && state.analysis) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Sparkles className="text-accent" /> AI Analysis Complete</CardTitle>
                <CardDescription>We've analyzed your message. Here's what we understand.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {state.analysis.actionNeeded === 'requestMoreDetails' ? (
                    <Alert>
                        <Lightbulb className="h-4 w-4" />
                        <AlertTitle>We need a few more details!</AlertTitle>
                        <AlertDescription>
                            <p>To give you the best response, could you please provide more information about the following?</p>
                            <p className="font-semibold mt-2">{state.analysis.detailsRequested}</p>
                        </AlertDescription>
                    </Alert>
                ) : (
                    <Alert>
                         <Terminal className="h-4 w-4" />
                        <AlertTitle>Message Summary</AlertTitle>
                        <AlertDescription>
                           <ul className="list-disc pl-5 space-y-1 mt-2">
                             {Object.entries(state.analysis.summary).map(([key, value]) => value && (
                               <li key={key}>
                                 <span className="font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1')}: </span>
                                 {String(value)}
                               </li>
                             ))}
                           </ul>
                        </AlertDescription>
                    </Alert>
                )}
                 <Button onClick={() => reset()} variant="outline" className="w-full">Start Over</Button>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Send us a message</CardTitle>
        <CardDescription>Our AI assistant will analyze your request for a faster response.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" {...register("name")} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone (Optional)</Label>
            <Input id="phone" type="tel" {...register("phone")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" {...register("message")} rows={5} />
            {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
          </div>
          <SubmitButton />
           {state.type === "error" && (
                <p className="text-sm text-destructive text-center">{state.message}</p>
            )}
        </form>
      </CardContent>
    </Card>
  );
}
