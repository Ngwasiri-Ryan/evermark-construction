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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Loader2 } from "lucide-react";
import { handleQuoteForm } from "@/app/quote/actions";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

const quoteFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().optional(),
  projectType: z.string({ required_error: "Please select a project type." }),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type QuoteFormValues = z.infer<typeof quoteFormSchema>;

const initialState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Submit Quote Request
    </Button>
  );
}

export default function QuoteForm() {
  const [state, formAction] = useFormState(handleQuoteForm, initialState);
  const { register, handleSubmit, formState: { errors }, control, reset } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
  });
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      reset();
    }
    if(state.message) {
      toast({
        title: state.success ? "Success!" : "Error",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      })
    }
  }, [state, reset, toast]);
  
  if (state.success) {
      return (
        <Card className="text-center">
            <CardContent className="p-8">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4"/>
                <h2 className="text-2xl font-bold font-headline">Thank You!</h2>
                <p className="text-muted-foreground mt-2">Your quote request has been submitted successfully. We will get back to you shortly.</p>
            </CardContent>
        </Card>
      )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Details</CardTitle>
        <CardDescription>Fill out the form below to get started.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" {...register("name")} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number (Optional)</Label>
            <Input id="phone" type="tel" {...register("phone")} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2 md:col-span-1">
              <Label htmlFor="projectType">Project Type</Label>
              <Select name="projectType">
                <SelectTrigger>
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
               {errors.projectType && <p className="text-sm text-destructive">{errors.projectType.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">Estimated Budget (Optional)</Label>
              <Input id="budget" {...register("budget")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timeline">Desired Timeline (Optional)</Label>
              <Input id="timeline" {...register("timeline")} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Project Description</Label>
            <Textarea id="message" {...register("message")} rows={6} placeholder="Tell us about your project..." />
            {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
