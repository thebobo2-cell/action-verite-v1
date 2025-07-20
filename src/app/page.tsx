"use client";

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { GenerateTruthOrDareOutput, GenerateTruthOrDareInput } from '@/ai/flows/generate-truth-or-dare';
import { getTruthOrDare } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Logo } from '@/components/logo';
import { TruthOrDareCard } from '@/components/truth-or-dare-card';

type AgeCategory = 'Kids' | 'Teens' | 'Adults';
type GameState = 'setup' | 'loading' | 'playing';

export default function Home() {
  const [ageCategory, setAgeCategory] = useState<AgeCategory>('Teens');
  const [gameState, setGameState] = useState<GameState>('setup');
  const [generated, setGenerated] = useState<GenerateTruthOrDareOutput & { type: 'Truth' | 'Dare' } | null>(null);

  const handleGenerate = async (type: 'Truth' | 'Dare') => {
    setGameState('loading');
    const input: GenerateTruthOrDareInput = { ageCategory, type };
    try {
      const result = await getTruthOrDare(input);
      if (result) {
        setGenerated({ ...result, type });
        setGameState('playing');
      } else {
        // Handle case where result is null or undefined, maybe show an error
        console.error("Failed to get a valid response from the server.");
        setGameState('setup');
      }
    } catch (error) {
      console.error("Failed to generate:", error);
      setGameState('setup');
    }
  };

  const startNewGame = () => {
    setGenerated(null);
    setGameState('setup');
  }

  const renderContent = () => {
    switch (gameState) {
      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center gap-4 text-primary">
            <Loader2 className="h-12 w-12 animate-spin" />
            <p className="text-lg font-semibold">On cherche une bonne question...</p>
          </div>
        );
      case 'playing':
        if (!generated) return null;
        return (
          <TruthOrDareCard 
            type={generated.type} 
            question={generated.question} 
            onNewGame={startNewGame}
          />
        );
      case 'setup':
      default:
        return (
            <Card className="w-full max-w-md mx-auto shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">Configurez votre partie</CardTitle>
                    <CardDescription>Choisissez une catégorie d'âge pour commencer.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-8">
                    <div>
                        <Label className="text-lg font-semibold mb-3 block text-center">Catégorie d'âge</Label>
                        <RadioGroup
                            value={ageCategory}
                            onValueChange={(value: AgeCategory) => setAgeCategory(value)}
                            className="grid grid-cols-3 gap-4"
                        >
                            {(['Enfants', 'Ados', 'Adultes'] as const).map((cat, index) => {
                                const value = (['Kids', 'Teens', 'Adults'] as const)[index];
                                return (
                                    <div key={cat}>
                                        <RadioGroupItem value={value} id={value} className="sr-only" />
                                        <Label
                                            htmlFor={value}
                                            className="flex h-16 items-center justify-center rounded-md border-2 border-muted bg-popover p-4 text-base font-semibold hover:bg-accent/10 cursor-pointer [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:text-primary"
                                        >
                                            {cat}
                                        </Label>
                                    </div>
                                );
                            })}
                        </RadioGroup>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Button
                            size="lg"
                            className="h-20 text-2xl font-bold font-headline"
                            onClick={() => handleGenerate('Truth')}
                        >
                            Vérité
                        </Button>
                        <Button
                            size="lg"
                            variant="default"
                            className="h-20 text-2xl font-bold font-headline bg-accent hover:bg-accent/90 text-accent-foreground"
                            onClick={() => handleGenerate('Dare')}
                        >
                            Action
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-background via-pink-50 to-purple-50">
      <header className="absolute top-6 sm:top-8">
        <Logo />
      </header>
      <main className="w-full flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-muted-foreground text-sm">
        <p>Créé avec ❤️ et IA.</p>
      </footer>
    </div>
  );
}
