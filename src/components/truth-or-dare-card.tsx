"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, Copy, Check, Heart } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Timer } from '@/components/timer';

const translations = {
    fr: {
        truth: "Vérité",
        dare: "Action",
        newGame: "Nouveau jeu",
        copy: "Copier",
        share: "Partager",
        revealTruth: "Une Vérité...",
        revealDare: "Une Action...",
        touchToReveal: "Touchez pour révéler",
        copied: "Copié !",
        questionCopied: "La question a été copiée dans le presse-papiers.",
        linkCopied: "Le lien du jeu a été copié dans le presse-papiers.",
        oops: "Oups!",
        shareFailed: "Le partage a échoué. Veuillez réessayer.",
    },
    en: {
        truth: "Truth",
        dare: "Dare",
        newGame: "New Game",
        copy: "Copy",
        share: "Share",
        revealTruth: "A Truth...",
        revealDare: "A Dare...",
        touchToReveal: "Tap to reveal",
        copied: "Copied!",
        questionCopied: "The question has been copied to your clipboard.",
        linkCopied: "The game link has been copied to your clipboard.",
        oops: "Oops!",
        shareFailed: "Sharing failed. Please try again.",
    }
}


interface TruthOrDareCardProps {
  type: 'Truth' | 'Dare';
  question: string;
  onNewGame: () => void;
  lang: 'fr' | 'en';
}

export function TruthOrDareCard({ type, question, onNewGame, lang }: TruthOrDareCardProps) {
  const { toast } = useToast();
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const t = translations[lang];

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
            title: t.copied,
            description: t.linkCopied,
        });
      }
    } catch (err) {
      console.error("Error sharing:", err);
      toast({
        title: t.oops,
        description: t.shareFailed,
        variant: "destructive",
      });
    }
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(question);
    setIsCopied(true);
    toast({
        title: t.copied,
        description: t.questionCopied,
    });
    setTimeout(() => setIsCopied(false), 2000);
  }

  const cardColor = type === 'Truth' ? 'border-primary/50' : 'border-accent/50';

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md mx-auto">
        <div className="w-full" style={{ perspective: '1000px' }}>
            <div
                className={cn('relative w-full h-[450px] transition-transform duration-700 [transform-style:preserve-3d]', isFlipped ? '[transform:rotateY(180deg)]' : '')}
                onClick={handleFlip}
            >
                {/* Card Front */}
                <div className="absolute w-full h-full [backface-visibility:hidden] cursor-pointer">
                <Card className={cn("w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/80 to-accent/80", cardColor)}>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center text-primary-foreground">
                        <Heart className="w-24 h-24 mb-4 animate-pulse" />
                        <h2 className="text-2xl font-bold font-headline">{t.touchToReveal}</h2>
                        <p className="mt-2 text-lg">{type === 'Truth' ? t.revealTruth : t.revealDare}</p>
                    </CardContent>
                </Card>
                </div>

                {/* Card Back */}
                <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <Card className={cn("w-full h-full flex flex-col", cardColor)}>
                    <CardContent className="flex flex-col items-center justify-between p-6 flex-grow">
                    <div className="w-full text-center">
                        <h2 className={`text-2xl font-bold font-headline mb-4 ${type === 'Truth' ? 'text-primary' : 'text-accent'}`}>{type === 'Truth' ? t.truth : t.dare}</h2>
                        <div className="min-h-[250px] flex items-center justify-center">
                        <p className="text-xl sm:text-2xl font-medium break-words whitespace-pre-wrap">
                            {question}
                        </p>
                        </div>
                    </div>

                    <div className="w-full flex justify-center items-center gap-2 mt-auto pt-4">
                        <Button variant="outline" size="icon" onClick={handleCopy}>
                        {isCopied ? <Check className="text-green-500" /> : <Copy />}
                        <span className="sr-only">{t.copy}</span>
                        </Button>
                        <Button variant="outline" size="icon" onClick={(e) => { e.stopPropagation(); handleShare(); }}>
                            <Share2 />
                            <span className="sr-only">{t.share}</span>
                        </Button>
                        <Button onClick={(e) => { e.stopPropagation(); onNewGame(); }} className="flex-grow font-bold">{t.newGame}</Button>
                    </div>
                    </CardContent>
                </Card>
                </div>
            </div>
        </div>
        {isFlipped && type === 'Dare' && <Timer lang={lang} />}
    </div>
  );
}
