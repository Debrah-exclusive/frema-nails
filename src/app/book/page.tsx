import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function BookPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]">
      <h1 className="text-4xl font-bold mb-4">Book an Appointment</h1>
      <p className="text-xl text-muted-foreground mb-8">
        Ready to get your nails done? Book your appointment with us today!
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button asChild size="lg">
          <Link href="/book-online">
            Book Online
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/contact">
            Contact Us to Book
          </Link>
        </Button>
      </div>
    </div>
  );
}
