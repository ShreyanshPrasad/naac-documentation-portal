import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { H1, Lead } from "@/components/ui/typography";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6 p-6 sm:p-8">
      <div className="space-y-2">
        <H1>Contact</H1>
        <Lead>Questions about a document or access? Send a message.</Lead>
      </div>

      <Card>
        <CardContent className="pt-6">
          <ContactForm />
        </CardContent>
      </Card>
    </div>
  );
}
