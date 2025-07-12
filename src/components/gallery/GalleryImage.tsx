"use client";

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';

type GalleryItem = {
  title: string;
  description: string;
  image: string;
  hint: string;
};

export default function GalleryImage({ item }: { item: GalleryItem }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
          <div className="overflow-hidden">
            <Image
              src={item.image}
              alt={item.title}
              width={400}
              height={400}
              className="w-full h-auto object-cover aspect-square transform group-hover:scale-110 transition-transform duration-300"
              data-ai-hint={item.hint}
            />
          </div>
          <CardContent className="p-4">
            <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
            <CardDescription className="text-sm">{item.description}</CardDescription>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-3xl p-0">
        <DialogHeader className="hidden">
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription>{item.description}</DialogDescription>
        </DialogHeader>
        <Image
          src={item.image}
          alt={item.title}
          width={800}
          height={800}
          className="w-full h-auto rounded-lg"
          data-ai-hint={item.hint}
        />
      </DialogContent>
    </Dialog>
  );
}
