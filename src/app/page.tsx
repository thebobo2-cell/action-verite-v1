"use client";

import { useState } from 'react';
import { Loader2, Settings, Globe } from 'lucide-react';
import type { GenerateTruthOrDareOutput, GenerateTruthOrDareInput } from '@/ai/flows/generate-truth-or-dare';
import { getTruthOrDare } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Logo } from '@/components/logo';
import { TruthOrDareCard } from '@/components/truth-or-dare-card';

type AgeCategory = 'Couple' | 'Simple' | 'Chaud' | 'Extreme' | 'Adult (+18)' | 'Charnelle +18ans';
type GameState = 'setup' | 'loading' | 'playing';
type Language = 'fr' | 'en';

const translations = {
    fr: {
        configureGame: "Configurez votre partie",
        chooseAge: "Choisissez une catégorie pour commencer.",
        ageCategory: "Catégorie",
        couple: "Couple",
        simple: "Simple",
        chaud: "Chaud",
        extreme: "Extrême",
        adult: "Adulte (+18)",
        charnelle: "Charnelle (+18ans)",
        truth: "Vérité",
        dare: "Action",
        generating: "On cherche une bonne question...",
        newGame: "Nouveau jeu",
        madeWith: "Créé avec ❤️ et IA.",
        settings: "Paramètres",
        language: "Langue",
        english: "Anglais",
        french: "Français",
        languageDescription: "Choisissez la langue de l'application.",
        revealTruth: "Une Vérité...",
        revealDare: "Une Action...",
        touchToReveal: "Touchez pour révéler",
        copied: "Copié !",
        questionCopied: "La question a été copiée dans le presse-papiers.",
        linkCopied: "Le lien du jeu a été copié dans le presse-papiers.",
        oops: "Oups!",
        shareFailed: "Le partage a échoué. Veuillez réessayer.",
        timerTitle: "Minuteur pour l'action",
        duration: "Durée (sec)",
    },
    en: {
        configureGame: "Set up your game",
        chooseAge: "Choose a category to start.",
        ageCategory: "Category",
        couple: "Couple",
        simple: "Simple",
        chaud: "Hot",
        extreme: "Extreme",
        adult: "Adult (18+)",
        charnelle: "Carnal (18+)",
        truth: "Truth",
        dare: "Dare",
        generating: "Thinking of a good one...",
        newGame: "New Game",
        madeWith: "Made with ❤️ and AI.",
        settings: "Settings",
        language: "Language",
        english: "English",
        french: "French",
        languageDescription: "Choose the application language.",
        revealTruth: "A Truth...",
        revealDare: "A Dare...",
        touchToReveal: "Tap to reveal",
        copied: "Copied!",
        questionCopied: "The question has been copied to your clipboard.",
        linkCopied: "The game link has been copied to your clipboard.",
        oops: "Oops!",
        shareFailed: "Sharing failed. Please try again.",
        timerTitle: "Timer for the dare",
        duration: "Duration (sec)",
    }
}

const ageCategories: AgeCategory[] = ['Couple', 'Simple', 'Chaud', 'Extreme', 'Adult (+18)', 'Charnelle +18ans'];

export default function Home() {
  const [ageCategory, setAgeCategory] = useState<AgeCategory>('Simple');
  const [gameState, setGameState] = useState<GameState>('setup');
  const [generated, setGenerated] = useState<GenerateTruthOrDareOutput & { type: 'Truth' | 'Dare' } | null>(null);
  const [language, setLanguage] = useState<Language>('fr');

  const t = translations[language];

  const handleGenerate = async (type: 'Truth' | 'Dare') => {
    setGameState('loading');
    const input: GenerateTruthOrDareInput = { ageCategory, type, language };
    try {
      const result = await getTruthOrDare(input);
      if (result) {
        setGenerated({ ...result, type });
        setGameState('playing');
      } else {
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

  const getCategoryTranslation = (category: AgeCategory) => {
      switch (category) {
          case 'Couple': return t.couple;
          case 'Simple': return t.simple;
          case 'Chaud': return t.chaud;
          case 'Extreme': return t.extreme;
          case 'Adult (+18)': return t.adult;
          case 'Charnelle +18ans': return t.charnelle;
      }
  }

  const renderContent = () => {
    switch (gameState) {
      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center gap-4 text-primary">
            <Loader2 className="h-12 w-12 animate-spin" />
            <p className="text-lg font-semibold">{t.generating}</p>
          </div>
        );
      case 'playing':
        if (!generated) return null;
        return (
          <TruthOrDareCard 
            type={generated.type} 
            question={generated.question} 
            onNewGame={startNewGame}
            lang={language}
          />
        );
      case 'setup':
      default:
        return (
            <Card className="w-full max-w-md mx-auto shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">{t.configureGame}</CardTitle>
                    <CardDescription>{t.chooseAge}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-8">
                    <div>
                        <Label className="text-lg font-semibold mb-3 block text-center">{t.ageCategory}</Label>
                        <RadioGroup
                            value={ageCategory}
                            onValueChange={(value: AgeCategory) => setAgeCategory(value)}
                            className="grid grid-cols-2 lg:grid-cols-3 gap-2"
                        >
                            {ageCategories.map((value) => {
                                const cat = getCategoryTranslation(value);
                                return (
                                    <div key={value}>
                                        <RadioGroupItem value={value} id={value} className="sr-only" />
                                        <Label
                                            htmlFor={value}
                                            className="flex h-12 items-center justify-center rounded-md border-2 border-muted bg-popover p-2 text-sm font-semibold hover:bg-accent/10 cursor-pointer [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:text-primary text-center"
                                        >
                                            {cat}
                                        </Label>
                                    </div>
                                );
                            })}
                        </RadioGroup>
                    </div>

                    <div className={ageCategory === 'Charnelle +18ans' ? 'grid grid-cols-1' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
                        {ageCategory !== 'Charnelle +18ans' && (
                            <Button
                                size="lg"
                                className="h-20 text-2xl font-bold font-headline"
                                onClick={() => handleGenerate('Truth')}
                            >
                                {t.truth}
                            </Button>
                        )}
                        <Button
                            size="lg"
                            variant="default"
                            className="h-20 text-2xl font-bold font-headline bg-accent hover:bg-accent/90 text-accent-foreground"
                            onClick={() => handleGenerate('Dare')}
                        >
                            {t.dare}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-background via-pink-50 to-purple-50">
      <header className="absolute top-6 sm:top-8 flex justify-between items-center w-full px-6 sm:px-8">
        <Logo />
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon">
              <Settings className="h-6 w-6" />
              <span className="sr-only">{t.settings}</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><Globe/> {t.settings}</DialogTitle>
              <DialogDescription>
                {t.languageDescription}
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
                <Label className="text-base font-semibold mb-3 block">{t.language}</Label>
                <RadioGroup
                    value={language}
                    onValueChange={(value: Language) => setLanguage(value)}
                    className="grid grid-cols-2 gap-4"
                >
                    {(['fr', 'en'] as const).map((lang) => (
                        <div key={lang}>
                            <RadioGroupItem value={lang} id={lang} className="sr-only" />
                            <Label
                                htmlFor={lang}
                                className="flex h-12 items-center justify-center rounded-md border-2 border-muted bg-popover p-4 text-sm font-semibold hover:bg-accent/10 cursor-pointer [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:text-primary"
                            >
                                {lang === 'fr' ? t.french : t.english}
                            </Label>
                        </div>
                    ))}
                </RadioGroup>
            </div>
          </DialogContent>
        </Dialog>
      </header>
      <main className="w-full flex-grow flex items-center justify-center px-2">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-muted-foreground text-sm">
        <p>{t.madeWith}</p>
      </footer>
    </div>
  );
}
