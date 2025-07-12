import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Paintbrush,
  Gem,
  Heart,
  Layers,
  Wand2,
} from 'lucide-react';

const services = [
  {
    title: 'Gel & Acrylic Extensions',
    description: 'Durable and beautiful extensions for your desired length and shape.',
    image: 'https://placehold.co/400x300.png',
    hint: 'acrylic nails',
  },
  {
    title: 'Custom Nail Art',
    description: 'Unique, hand-painted designs to express your personal style.',
    image: 'https://placehold.co/400x300.png',
    hint: 'colorful nails',
  },
  {
    title: 'Nail Care & Spa Treatments',
    description: 'Rejuvenating treatments to keep your nails healthy and strong.',
    image: 'https://placehold.co/400x300.png',
    hint: 'manicure spa',
  },
  {
    title: 'Bridal & Event Nails',
    description: 'Elegant and sophisticated nails for your special occasions.',
    image: 'https://placehold.co/400x300.png',
    hint: 'bridal nails',
  },
];

const gallery_preview = [
  { image: 'https://placehold.co/400x400.png', hint: 'pink sprinkle nails' },
  { image: 'https://placehold.co/400x400.png', hint: 'sticker nail art' },
  { image: 'https://placehold.co/400x400.png', hint: 'rainbow pastel nails' },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-headline font-bold text-gray-900 leading-tight text-balance">
                Nail Your Style, <br />
                <span className="text-primary">Bold Designs</span>
              </h1>
              <p className="text-2xl font-headline text-gray-700">
                Perfect Just for You!
              </p>
              <p className="text-lg text-muted-foreground text-balance">
                From intricate designs to minimalist elegance, our expert nail
                artists transform your ideas into beautiful, one-of-a-kind
                creations.
              </p>
              <div className="flex gap-4 justify-center md:justify-start">
                <Button asChild size="lg" className="rounded-full shadow-lg">
                  <Link href="/book">Book Now</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full shadow-sm"
                >
                  <Link href="/services">See More</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://placehold.co/600x600.png"
                alt="Hands with nail art tools"
                width={600}
                height={600}
                className="rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                data-ai-hint="hands nails"
              />
            </div>
          </div>
          <div className="mt-16 flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="text-lg py-2 px-4 rounded-full"><Sparkles className="mr-2 h-4 w-4 text-accent" />Nail care</Badge>
            <Badge variant="outline" className="text-lg py-2 px-4 rounded-full"><Paintbrush className="mr-2 h-4 w-4 text-accent" />Manicure</Badge>
            <Badge variant="outline" className="text-lg py-2 px-4 rounded-full"><Heart className="mr-2 h-4 w-4 text-accent" />Pedicure</Badge>
            <Badge variant="outline" className="text-lg py-2 px-4 rounded-full"><Gem className="mr-2 h-4 w-4 text-accent" />Nail Art</Badge>
            <Badge variant="outline" className="text-lg py-2 px-4 rounded-full"><Layers className="mr-2 h-4 w-4 text-accent" />Nail Extensions</Badge>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-gray-900">
            Elevate Your Nail Game
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-16 text-balance">
            Prioritizing nail health, comfort, and satisfaction in every service.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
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
                <CardContent className="p-6">
                  <CardTitle className="font-headline text-xl mb-2">{service.title}</CardTitle>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-gray-900">
            Step Into Nail Art Magic
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12 text-balance">
            Discover art that brings confidence and color to your fingertips.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {gallery_preview.map((item, index) => (
              <div key={index} className="overflow-hidden rounded-2xl">
                <Image
                  src={item.image}
                  alt={`Gallery image ${index + 1}`}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                  data-ai-hint={item.hint}
                />
              </div>
            ))}
          </div>
          <Button asChild size="lg" className="rounded-full shadow-lg">
            <Link href="/gallery">Explore Our Creations</Link>
          </Button>
        </div>
      </section>

      {/* AI Stylist Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-accent p-8 md:p-12 rounded-3xl shadow-xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-primary-foreground">
              <h2 className="text-3xl md:text-4xl font-headline font-bold mb-2">Need Inspiration?</h2>
              <p className="text-lg max-w-2xl opacity-90 text-balance">
                Use our AI-powered tool to get nail art suggestions based on your ideas. Just describe what you're looking for!
              </p>
            </div>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="rounded-full shadow-md text-primary-foreground bg-white/20 hover:bg-white/30"
            >
              <Link href="/ai-stylist"><Wand2 className="mr-2" />Try Our AI Stylist</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
