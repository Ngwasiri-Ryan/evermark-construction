import QuoteForm from "@/components/quote/QuoteForm";

export default function QuotePage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Request a Quote</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            Provide us with details about your project, and we'll get back to you with a comprehensive quote.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container max-w-3xl">
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
