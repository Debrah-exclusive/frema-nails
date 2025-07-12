import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="bg-white py-24">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-gray-900">
            About CathArt Studio
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12 text-balance">
            Where creativity, passion, and precision come together to create stunning nail art.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://placehold.co/600x700.png"
              alt="CathArt Studio interior"
              width={600}
              height={700}
              className="rounded-2xl shadow-xl w-full"
              data-ai-hint="nail salon"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-headline font-bold text-gray-800">Our Story</h2>
            <p className="text-lg text-muted-foreground">
              Founded in 2020, CathArt Studio was born from a passion for art and a love for making people feel beautiful. We believe that nails are a canvas for self-expression, and our mission is to provide an unparalleled experience where you can relax, unwind, and leave with nails that are a true reflection of your unique style.
            </p>
            <h2 className="text-3xl font-headline font-bold text-gray-800">Our Philosophy</h2>
            <p className="text-lg text-muted-foreground">
              We are committed to using only the highest quality, cruelty-free products. Our artists are constantly honing their skills and staying up-to-date with the latest trends and techniques to bring you the very best in nail care and design. Your health and safety are our top priorities, which is why we adhere to the strictest sanitation standards.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
