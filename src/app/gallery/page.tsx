import GalleryImage from '@/components/gallery/GalleryImage';

const galleryItems = [
  {
    title: 'Basic Nail Art',
    description: 'Clean, light pink polish with tiny candy sprinkles.',
    image: 'https://placehold.co/400x400.png',
    hint: 'pink sprinkle nails',
  },
  {
    title: 'Sticker Nail Art',
    description: 'Playful stickers like smiley faces or icons on a neutral base.',
    image: 'https://placehold.co/400x400.png',
    hint: 'sticker nail art',
  },
  {
    title: 'Rainbow Nail Art',
    description: 'Colorful, gradient nails in beautiful pastel rainbow tones.',
    image: 'https://placehold.co/400x400.png',
    hint: 'rainbow pastel nails',
  },
  {
    title: 'Galaxy Nail Art',
    description: 'Deep purple/blue sparkle polish with delicate stars and constellations.',
    image: 'https://placehold.co/400x400.png',
    hint: 'galaxy nails',
  },
  {
    title: 'Gradation Nail Art',
    description: 'Ombre blending of colors with a cloudy, dreamy, ethereal background.',
    image: 'https://placehold.co/400x400.png',
    hint: 'ombre nails',
  },
  {
    title: 'Hearth Nail Art',
    description: 'Glittery nails with heart motifs and festive vibes for any celebration.',
    image: 'https://placehold.co/400x400.png',
    hint: 'heart glitter nails',
  },
   {
    title: 'Minimalist Lines',
    description: 'Elegant and simple lines on a clean, nude base for a modern look.',
    image: 'https://placehold.co/400x400.png',
    hint: 'minimalist nails',
  },
   {
    title: 'Abstract Shapes',
    description: 'Bold and artistic abstract shapes in complementary colors.',
    image: 'https://placehold.co/400x400.png',
    hint: 'abstract nails',
  },
   {
    title: 'Floral Details',
    description: 'Delicate hand-painted flowers for a touch of nature and femininity.',
    image: 'https://placehold.co/400x400.png',
    hint: 'floral nails',
  },
];

export default function GalleryPage() {
  return (
    <div className="bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-gray-900">
            Step Into Nail Art Magic
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-16 text-balance">
            Explore our creations. Discover the art that brings confidence and color to your fingertips.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <GalleryImage key={index} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
