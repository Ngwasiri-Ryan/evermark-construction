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
    <Button type="submit" disabled={pending} className="w-full" size="lg">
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
        <Card className="border-2 border-accent/50 shadow-xl">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl"><Sparkles className="text-accent" /> AI Analysis Complete</CardTitle>
                <CardDescription className="text-lg">We've analyzed your message. Here's what we understand.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {state.analysis.actionNeeded === 'requestMoreDetails' ? (
                    <Alert variant="destructive">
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
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-3xl">Send us a message</CardTitle>
        <CardDescription className="text-lg">Our AI assistant will analyze your request for a faster response.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Input id="name" {...register("name")} placeholder=" " className="peer"/>
              <Label htmlFor="name" className="absolute left-3 top-2 text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-primary">Name</Label>
              {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
            </div>
            <div className="relative">
              <Input id="email" type="email" {...register("email")} placeholder=" " className="peer" />
              <Label htmlFor="email" className="absolute left-3 top-2 text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-primary">Email</Label>
              {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
            </div>
          </div>
          <div className="relative">
            <Input id="phone" type="tel" {...register("phone")} placeholder=" " className="peer"/>
            <Label htmlFor="phone" className="absolute left-3 top-2 text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-primary">Phone (Optional)</Label>
          </div>
          <div className="relative">
            <Textarea id="message" {...register("message")} rows={5} placeholder=" " className="peer" />
            <Label htmlFor="message" className="absolute left-3 top-2 text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-5 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-primary">Message</Label>
            {errors.message && <p className="text-sm text-destructive mt-1">{errors.message.message}</p>}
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