import { Heart } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center justify-center gap-2">
      <Heart className="text-primary size-8" fill="currentColor" />
      <h1 className="text-4xl font-bold tracking-tighter text-primary font-headline whitespace-nowrap">
        Coeur Vérité
      </h1>
    </div>
  );
}
