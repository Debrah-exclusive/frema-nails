import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function OnlineBookingPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Online Booking</h1>
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Select a Service</h2>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="manicure">Manicure</SelectItem>
              <SelectItem value="pedicure">Pedicure</SelectItem>
              <SelectItem value="gel">Gel Extensions</SelectItem>
              <SelectItem value="acrylic">Acrylic Extensions</SelectItem>
              <SelectItem value="nail-art">Custom Nail Art</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Select a Date and Time</h2>
          <div className="flex flex-col items-center space-y-4">
            <Calendar />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Choose a time slot" />
              </SelectTrigger>
              <SelectContent>
                {/* Placeholder time slots */}
                <SelectItem value="9am">9:00 AM</SelectItem>
                <SelectItem value="10am">10:00 AM</SelectItem>
                <SelectItem value="11am">11:00 AM</SelectItem>
                <SelectItem value="1pm">1:00 PM</SelectItem>
                <SelectItem value="2pm">2:00 PM</SelectItem>
                <SelectItem value="3pm">3:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Your Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Your Name" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="Your Email" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="Your Phone Number" />
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg">Book Appointment</Button>
        </div>
      </div>
    </div>
  );
}
