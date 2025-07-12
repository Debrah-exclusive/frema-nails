import NailArtForm from '@/components/ai/NailArtForm';
import { Wand2 } from 'lucide-react';

export default function AiStylistPage() {
  return (
    <div className="bg-white py-24">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
            <Wand2 className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-gray-900">
            AI-Powered Nail Art Stylist
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-16 text-balance">
            Unleash your creativity! Describe your dream nail art—think colors, styles, vibes, or occasions—and our AI will generate unique design suggestions just for you.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <NailArtForm />
        </div>
      </div>
    </div>
  );
}
