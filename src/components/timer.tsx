"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const translations = {
    fr: {
        timerTitle: "Minuteur pour l'action",
        duration: "Durée (sec)",
        pause: "Pause",
        start: "Démarrer",
        reset: "Réinitialiser"
    },
    en: {
        timerTitle: "Timer for the dare",
        duration: "Duration (sec)",
        pause: "Pause",
        start: "Start",
        reset: "Reset"
    }
}

interface TimerProps {
    lang: 'fr' | 'en';
}

export function Timer({ lang }: TimerProps) {
  const [initialTime, setInitialTime] = useState(60);
  const [time, setTime] = useState(initialTime);
  const [isActive, setIsActive] = useState(false);
  
  const t = translations[lang];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (time === 0 && isActive) {
      setIsActive(false);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, time]);

  const toggleTimer = () => {
    if (time === 0) {
        handleReset();
    }
    setIsActive(!isActive);
  };

  const handleReset = useCallback(() => {
    setIsActive(false);
    setTime(initialTime);
  }, [initialTime]);

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseInt(e.target.value, 10);
    if (!isNaN(newTime) && newTime > 0) {
        setInitialTime(newTime);
        if (!isActive) {
            setTime(newTime);
        }
    }
  };
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="w-full max-w-xs border-accent/50 bg-card/80 backdrop-blur-sm">
      <CardContent className="p-4">
        <div className="flex flex-col items-center gap-4">
            <h3 className="font-semibold text-accent font-headline">{t.timerTitle}</h3>
            <div className="text-5xl font-bold font-mono text-accent tabular-nums">
                {formatTime(time)}
            </div>
            <div className="flex w-full items-end gap-2">
                <div className="flex-grow">
                    <Label htmlFor="duration" className="text-xs text-muted-foreground">{t.duration}</Label>
                    <Input id="duration" type="number" value={initialTime} onChange={handleTimeChange} disabled={isActive} className="w-full" />
                </div>
                <div className="flex gap-1">
                    <Button variant="outline" size="icon" onClick={toggleTimer} className="w-12 h-10">
                        {isActive ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                        <span className="sr-only">{isActive ? t.pause : t.start}</span>
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleReset} className="w-12 h-10">
                        <RotateCcw className="h-5 w-5" />
                        <span className="sr-only">{t.reset}</span>
                    </Button>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
