"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, Copy, Check, Heart } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Timer } from '@/components/timer';

interface TruthOrDareCardProps {
  type: 'Truth' | 'Dare';
  question: string;
  onNewGame: () => void;
}

export function TruthOrDareCard({ type, question, onNewGame }: TruthOrDareCardProps) {
  const { toast } = useToast();
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true);
    }
  };
  
  const handleShare = async () => {
    const shareData = {
      title: `Coeur Vérité - ${type}`,
      text: `${question} - Joue à Coeur Vérité!`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        toast({
            title: "Copié !",
            description: "Le lien du jeu a été copié dans le presse-papiers.",
        });
      }
    } catch (err) {
      console.error("Error sharing:", err);
      toast({
        title: "Oups!",
        description: "Le partage a échoué. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(question);
    setIsCopied(true);
    toast({
        title: "Copié !",
        description: "La question a été copiée dans le presse-papiers.",
    });
    setTimeout(() => setIsCopied(false), 2000);
  }

  const cardColor = type === 'Truth' ? 'border-primary/50' : 'border-accent/50';

  return (
    <div className="w-full max-w-md mx-auto" style={{ perspective: '1000px' }}>
      <div
        className={cn('relative w-full h-[450px] transition-transform duration-700', isFlipped ? '[transform:rotateY(180deg)]' : '')}
        style={{ transformStyle: 'preserve-3d' }}
        onClick={handleFlip}
      >
        {/* Card Front */}
        <div className="absolute w-full h-full backface-hidden cursor-pointer">
          <Card className={cn("w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/80 to-accent/80", cardColor)}>
            <CardContent className="flex flex-col items-center justify-center p-6 text-center text-primary-foreground">
                <Heart className="w-24 h-24 mb-4 animate-pulse" />
                <h2 className="text-2xl font-bold font-headline">Touchez pour révéler</h2>
                <p className="mt-2 text-lg">{type === 'Truth' ? 'Une Vérité...' : 'Une Action...'}</p>
            </CardContent>
          </Card>
        </div>

        {/* Card Back */}
        <div className="absolute w-full h-full backface-hidden [transform:rotateY(180deg)]">
          <Card className={cn("w-full h-full flex flex-col", cardColor)}>
            <CardContent className="flex flex-col items-center justify-between p-6 flex-grow">
              <div className="w-full text-center">
                <h2 className={`text-2xl font-bold font-headline mb-4 ${type === 'Truth' ? 'text-primary' : 'text-accent'}`}>{type === 'Truth' ? 'Vérité' : 'Action'}</h2>
                <div className="min-h-[100px] flex items-center justify-center">
                  <p className="text-2xl font-medium">
                    {question}
                  </p>
                </div>
              </div>

              {type === 'Dare' && <Timer />}

              <div className="w-full flex justify-center items-center gap-2 mt-auto pt-4">
                <Button variant="outline" size="icon" onClick={handleCopy}>
                  {isCopied ? <Check className="text-green-500" /> : <Copy />}
                  <span className="sr-only">Copier</span>
                </Button>
                <Button variant="outline" size="icon" onClick={handleShare}>
                    <Share2 />
                    <span className="sr-only">Partager</span>
                </Button>
                <Button onClick={onNewGame} className="flex-grow font-bold">Nouveau jeu</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
