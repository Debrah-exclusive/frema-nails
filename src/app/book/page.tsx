import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, User } from 'lucide-react';
import Link from 'next/link';

export default function BookPage() {
  return (
    <div className="bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl md:text-4xl font-headline font-bold text-gray-900">
                Book Your Appointment
              </CardTitle>
              <p className="text-muted-foreground pt-2">
                We can't wait to pamper you!
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Online Booking Coming Soon!</h3>
                    <p className="text-muted-foreground">
                      Our new online booking system is under construction. In the meantime, please give us a call to schedule your visit.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Hours of Operation</h3>
                    <p className="text-muted-foreground">
                      Tuesday - Friday: 10am - 7pm <br />
                      Saturday: 9am - 5pm <br />
                      Sunday & Monday: Closed
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Contact Us to Book</h3>
                    <p className="text-muted-foreground font-bold text-xl text-primary">
                      (123) 456-7890
                    </p>
                    <p className="text-muted-foreground">
                      Give us a call and our receptionist will be happy to assist you in finding the perfect time for your appointment.
                    </p>
                  </div>
                </div>

                <div className="text-center pt-4">
                  <Button asChild size="lg" className="rounded-full">
                    <Link href="/services">View Our Services</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
