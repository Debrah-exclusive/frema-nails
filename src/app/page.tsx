import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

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

export default function Home() {
  return (
    <div className="bg-[#F8F9FA] flex flex-col items-center">
      <div className="w-full bg-[#F8F9FA]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-8">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight tracking-tight">
                Nail Your Style,
                <br />
                Bold Designs,
                <br />
                Perfect Just for You!
              </h1>
            </div>
            <div className="space-y-6">
              <p className="text-lg text-gray-600 text-balance">
                From intricate designs to minimalist elegance, our expert nail
                artists transform your ideas into beautiful, one-of-a-kind
                creations.
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg" className="rounded-full shadow-lg bg-[#EBF3FF] text-[#4D86FF] hover:bg-blue-100">
                  <Link href="/book">
                    Book now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full shadow-sm bg-white"
                >
                  <Link href="/services">See more</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://placehold.co/1200x675.png"
              alt="Nail art in progress"
              layout="fill"
              objectFit="cover"
              data-ai-hint="manicure nails"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-4xl font-bold mb-4">
                We Are Here
                <br />
                For Your Nails.
              </h2>
              <div className="flex -space-x-2">
                <AvatarImage src="https://placehold.co/40x40.png" alt="User 1" hint="woman face" />
                <AvatarImage src="https://placehold.co/40x40.png" alt="User 2" hint="woman face" />
                <AvatarImage src="https://placehold.co/40x40.png" alt="User 3" hint="woman face" />
                <AvatarImage src="https://placehold.co/40x40.png" alt="User 4" hint="woman face" />
              </div>
            </div>
            <div className="absolute bottom-8 right-8 flex flex-wrap gap-2 justify-end max-w-xs">
              <Badge variant="secondary" className="bg-white/30 text-white backdrop-blur-sm rounded-md text-sm">Nail spa</Badge>
              <Badge variant="secondary" className="bg-white/30 text-white backdrop-blur-sm rounded-md text-sm">Nail care</Badge>
              <Badge variant="secondary" className="bg-white/30 text-white backdrop-blur-sm rounded-md text-sm">Manicure</Badge>
              <Badge variant="secondary" className="bg-white/30 text-white backdrop-blur-sm rounded-md text-sm">Nail Extensions</Badge>
              <Badge variant="secondary" className="bg-white/30 text-white backdrop-blur-sm rounded-md text-sm">Pedicure</Badge>
              <Badge variant="secondary" className="bg-white/30 text-white backdrop-blur-sm rounded-md text-sm">Nail Art</Badge>
            </div>
          </div>
        </div>
      </div>
      
      <div className="w-full bg-white py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-8 md:mb-0">
              <p className="text-sm font-medium text-gray-500 mb-2">/Services</p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
                Elevate Your Nail Game
                <br />
                with <span className="text-gray-500">Our Expert Services</span>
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
              imageSrc="https://placehold.co/400x600.png"
              imageHint="gel nails"
              title="Gel & Acrylic Extensions"
              className="md:col-span-1"
            />
            <ServiceCard 
              href="/services" 
              imageSrc="https://placehold.co/400x600.png"
              imageHint="colorful nails"
              title="Custom Nail Art"
              className="md:col-span-1"
            />
            <div className="md:col-span-1 grid grid-rows-2 gap-6">
              <ServiceCard 
                href="/services" 
                imageSrc="https://placehold.co/400x300.png"
                imageHint="manicure spa"
                title="Nail Care & Spa Treatments"
              />
              <ServiceCard 
                href="/services" 
                imageSrc="https://placehold.co/400x300.png"
                imageHint="bridal nails"
                title="Bridal & Event Nails"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
