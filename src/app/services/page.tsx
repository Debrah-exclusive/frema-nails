import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const services = [
  {
    title: 'Gel & Acrylic Extensions',
    description: 'Durable and beautiful extensions for your desired length and shape. We use high-quality products to ensure a long-lasting, flawless finish.',
    image: 'https://placehold.co/400x300.png',
    hint: 'acrylic nails',
  },
  {
    title: 'Custom Nail Art',
    description: 'From simple accents to intricate masterpieces, our talented artists can bring any design to life. Bring your inspiration or choose from our extensive portfolio.',
    image: 'https://placehold.co/400x300.png',
    hint: 'colorful nails',
  },
  {
    title: 'Nail Care & Spa Treatments',
    description: 'Rejuvenating treatments including manicures and pedicures designed to nourish your nails, cuticles, and skin, leaving your hands and feet feeling soft and refreshed.',
    image: 'https://placehold.co/400x300.png',
    hint: 'manicure spa',
  },
  {
    title: 'Bridal & Event Nails',
    description: 'Elegant and sophisticated nails for your special occasions. We offer consultations to create the perfect look for your wedding, prom, or any other event.',
    image: 'https://placehold.co/400x300.png',
    hint: 'bridal nails',
  },
  {
    title: 'Classic Manicure',
    description: 'A timeless treatment that includes shaping, buffing, cuticle care, a relaxing hand massage, and a polish of your choice.',
    image: 'https://placehold.co/400x300.png',
    hint: 'classic manicure',
  },
  {
    title: 'Luxury Pedicure',
    description: 'Indulge in a spa pedicure that includes an exfoliating scrub, a hydrating mask, a soothing foot massage, and meticulous nail care.',
    image: 'https://placehold.co/400x300.png',
    hint: 'luxury pedicure',
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white py-24">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-gray-900">
            Our Expert Services
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-16 text-balance">
            Prioritizing nail health, comfort, and your ultimate satisfaction in every single service we provide.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 flex flex-col">
              <CardHeader className="p-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover"
                  data-ai-hint={service.hint}
                />
              </CardHeader>
              <CardContent className="p-6 flex-grow flex flex-col">
                <CardTitle className="font-headline text-xl mb-2">{service.title}</CardTitle>
                <p className="text-muted-foreground flex-grow">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
