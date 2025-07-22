import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const AvatarImage = ({ src, alt, hint }: { src: string; alt: string, hint: string }) => (
  <Image
    src={src}
    alt={alt}
    width={40}
    height={40}
    className="rounded-full border-2 border-white"
    data-ai-hint={hint}
  />
);

const ServiceCard = ({
  href,
  imageSrc,
  imageHint,
  title,
  className,
}: {
  href: string;
  imageSrc: string;
  imageHint: string;
  title: string;
  className?: string;
}) => (
  <Link href={href} className={cn('relative block overflow-hidden rounded-2xl group', className)}>
    <Image
      src={imageSrc}
      alt={title}
      width={400}
      height={600}
      className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-105"
      data-ai-hint={imageHint}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
    <h3 className="absolute bottom-6 left-6 text-white text-2xl font-bold font-headline">
      {title}
    </h3>
  </Link>
);

const galleryItems = [
  {
    title: 'Basic Nail Art',
    description: 'Featuring clean and simple designs.',
    image: 'https://placehold.co/400x400.png',
    hint: 'pink sprinkle nails',
  },
  {
    title: 'Sticker Nail Art',
    description: 'Offering quick and fun designs for your nail.',
    image: 'https://placehold.co/400x400.png',
    hint: 'sticker nail art',
  },
  {
    title: 'Rainbow Nail Art',
    description: 'Brighten your day with colorful nail art.',
    image: 'https://placehold.co/400x400.png',
    hint: 'rainbow pastel nails',
  },
  {
    title: 'Galaxy Nail Art',
    description: 'Shine bright with galaxy themed nail art.',
    image: 'https://placehold.co/400x400.png',
    hint: 'galaxy nails',
  },
  {
    title: 'Gradation Nail Art',
    description: 'Color transitions blend beautifully.',
    image: 'https://placehold.co/400x400.png',
    hint: 'ombre nails',
  },
  {
    title: 'Hearth Nail Art',
    description: 'Make your nails romantic and lovely.',
    image: 'https://placehold.co/400x400.png',
    hint: 'heart glitter nails',
  },
];

const testimonials = [
  {
    name: 'Jessica M.',
    quote: "Absolutely in love with my nails! The attention to detail is unmatched. I showed them a picture and they recreated it perfectly. This is my new go-to spot!",
    image: '/168-1689599_male-user-filled-icon-user-icon-100-x.png',
    hint: 'woman portrait',
  },
  {
    name: 'Sarah L.',
    quote: "The best nail salon experience I've ever had. The artists are so talented and friendly, and the atmosphere is so relaxing. I always leave feeling pampered and beautiful.",
    image: '/168-1689599_male-user-filled-icon-user-icon-100-x.png',
    hint: 'smiling woman',
  },
  {
    name: 'Emily R.',
    quote: "I'm constantly getting compliments on my nails thanks to CathArt Studio. Their custom designs are always stunning and last for weeks. Highly recommend!",
    image: '/168-1689599_male-user-filled-icon-user-icon-100-x.png',
    hint: 'woman face',
  },
];


export default function Home() {
  return (
    <div className="bg-background flex flex-col items-center">
      <div className="w-full bg-background py-1 sm:py-2">
        <div className="container mx-auto max-w-8xl px-4 sm:px-1 py-16 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-8">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-headline font-bold text-foreground leading-tight tracking-tight">
                Nail Your Style,
                <br />
                Bold Designs,
                <br />
                Perfect Just for You!
              </h1>
            </div>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground text-balance">
                From intricate designs to minimalist elegance, our expert nail
                artists transform your ideas into beautiful, one-of-a-kind
                creations.
              </p>
              <div className="flex gap-1 centre">
                <Button asChild size="lg" className="rounded-full shadow-lg">
                  <Link href="/book">
                    Book now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full shadow-sm bg-background"
                >
                  <Link href="/services">See more</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/pexels-rdne-7755653.jpg"
              alt="Nail art in progress"
              fill
              className="object-cover"
              objectPosition="center" // Adjust this to move the image upwards
              data-ai-hint="manicure nails"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-4xl font-headline font-bold mb-4">
                We Are Here
                <br />
                For Your Nails.
              </h2>
              <div className="flex -space-x-2">
                <Image
                  src="/my-notion-face-transparent (1).png"
                alt="User 1 memoji face"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-white"
                />
                <Image
                  src="/my-notion-face-portrait (1).png"
                  alt="User 2 memoji"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-white"
                />
                <Image
                  src="/my-notion-face-portrait.png"
                  alt="User 3 memoji"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-white"
                />
                <Image
                  src="/my-notion-face-transparent.png"
                  alt="User 4 memoji"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-white"
                />
              </div>
            </div>
            <div className="absolute bottom-8 right-8 flex flex-wrap gap-2 justify-end max-w-xs">
            <Badge variant="secondary" className="relative bg-white/15 text-white backdrop-blur-md rounded-md text-sm border border-white/20 shadow-md hover:-translate-y-0.5 transition-transform">Nail spa</Badge>
            <Badge variant="secondary" className="relative bg-white/15 text-white backdrop-blur-md rounded-md text-sm border border-white/20 shadow-md hover:-translate-y-0.5 transition-transform">Nail care</Badge>
            <Badge variant="secondary" className="relative bg-white/15 text-white backdrop-blur-md rounded-md text-sm border border-white/20 shadow-md hover:-translate-y-0.5 transition-transform">Manicure</Badge>
            <Badge variant="secondary" className="relative bg-white/15 text-white backdrop-blur-md rounded-md text-sm border border-white/20 shadow-md hover:-translate-y-0.5 transition-transform">Nail Extensions</Badge>
            <Badge variant="secondary" className="relative bg-white/15 text-white backdrop-blur-md rounded-md text-sm border border-white/20 shadow-md hover:-translate-y-0.5 transition-transform">Pedicure</Badge>
            <Badge variant="secondary" className="relative bg-white/15 text-white backdrop-blur-md rounded-md text-sm border border-white/20 shadow-md hover:-translate-y-0.5 transition-transform">Nail Art</Badge>
            </div>
          </div>
        </div>
      </div>
      
      <div className="w-full bg-secondary/50 py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-8 md:mb-0">
              <p className="text-sm font-medium text-muted-foreground mb-2">/Services</p>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
                Elevate Your Nail Game
                <br />
                with <span className="text-primary/80">Our Expert Services</span>
              </h2>
            </div>
            <div className="md:text-right max-w-md">
              <p className="text-muted-foreground mb-6">
                Prioritizing nail health, comfort, and satisfaction in every service.
              </p>
              <Button asChild variant="outline" className="rounded-full shadow-sm">
                <Link href="/services">See more</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px]">
            <ServiceCard 
              href="/services" 
              imageSrc="/pexels-cottonbro-3997379.jpg"
              imageHint="gel nails"
              title="Gel & Acrylic Extensions"
              className="md:col-span-1"
            />
            <ServiceCard 
              href="/services" 
              imageSrc="/pexels-esra-afsar-123882149-15001874.jpg"
              imageHint="colorful nails"
              title="Custom Nail Art"
              className="md:col-span-1"
            />
            <div className="md:col-span-1 grid grid-rows-2 gap-6">
              <ServiceCard 
                href="/services" 
                imageSrc="/pexels-ivan-samkov-7990099.jpg"
                imageHint="manicure spa"
                title="Nail Care & Spa Treatments"
              />
              <ServiceCard 
                href="/services" 
                imageSrc="/pexels-iriser-916340.jpg"
                imageHint="bridal nails"
                title="Bridal & Event Nails"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-background py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-8 md:mb-0">
              <p className="text-sm font-medium text-muted-foreground mb-2">/Gallery</p>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
                Step Into Nail Art Magic
                <br />
                <span className="text-primary/80">Explore Our Creations</span>
              </h2>
            </div>
            <div className="md:text-right max-w-md">
              <p className="text-muted-foreground mb-6">
                Discover art that brings confidence and color to your fingertips.
              </p>
              <Button asChild variant="outline" className="rounded-full shadow-sm">
                <Link href="/gallery">View full gallery</Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <div key={index}>
                <div className="overflow-hidden rounded-2xl group mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover aspect-square transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={item.hint}
                  />
                </div>
                <h3 className="font-headline text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-secondary/50 py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-8 relative">
          <div className="absolute inset-0 -m-8">
             <Image src="https://placehold.co/1200x800.png" alt="background texture" fill objectFit="cover" className="opacity-5" data-ai-hint="soft texture" />
          </div>
          <div className="text-center mb-12 relative">
            <p className="text-sm font-medium text-muted-foreground mb-2">/Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-background/50 backdrop-blur-lg border border-white/30 shadow-xl rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={80}
                    height={80}
                    className="rounded-full mb-4 border-4 border-white shadow-md"
                    data-ai-hint={testimonial.hint}
                  />
                  <p className="text-muted-foreground text-balance mb-4">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-0.5 text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                  </div>
                  <h3 className="font-bold font-body text-lg text-foreground">{testimonial.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-background py-24">
        <div className="container mx-auto max-w-5xl px-4 sm:px-8">
          <Card className="bg-gradient-to-br from-primary/80 to-primary text-primary-foreground rounded-3xl shadow-2xl">
            <div className="grid md:grid-cols-2 items-center">
              <div className="p-8 md:p-12">
                <div className="inline-block bg-white/20 p-3 rounded-full mb-4">
                  <Wand2 className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Meet Your AI Stylist</h2>
                <p className="text-white/80 mb-6 text-balance">
                  Can't decide on a design? Describe your vibe, and our AI will dream up the perfect nail art for you.
                </p>
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full shadow-lg">
                  <Link href="/ai-stylist">
                    Try it now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative h-64 md:h-full hidden md:block">
                 <Image src="/Screenshot 2025-07-22 105129.png" alt="AI Stylist Illustration" fill objectFit="cover" className="rounded-r-3xl" data-ai-hint="abstract art" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
