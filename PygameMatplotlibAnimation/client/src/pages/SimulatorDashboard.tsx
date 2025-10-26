import { useState, useEffect, useCallback } from 'react';
import BrainSignalCanvas from '@/components/BrainSignalCanvas';
import SignalGraph from '@/components/SignalGraph';
import ControlPanel from '@/components/ControlPanel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SimulatorDashboard() {
  const [focusLevel, setFocusLevel] = useState(0.5);
  const [signalHistory, setSignalHistory] = useState<number[]>([0.5]);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSignalHistory(prev => [...prev, focusLevel]);
    }, 100);

    return () => clearInterval(interval);
  }, [focusLevel]);

  const handleFocusChange = useCallback((value: number) => {
    setFocusLevel(value);
    setIsActive(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusLevel(prev => Math.min(1, prev + 0.05));
        setIsActive(true);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusLevel(prev => Math.max(0, prev - 0.05));
        setIsActive(true);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        setFocusLevel(0.5);
        setIsActive(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-screen-xl mx-auto px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground" data-testid="text-app-title">
              Brain-Signal Simulator
            </h1>
            <p className="text-sm text-muted-foreground mt-1" data-testid="text-app-subtitle">
              FYP Research Demonstration
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto">
        <div className="max-w-screen-xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-3">
              <ControlPanel 
                focusLevel={focusLevel}
                onFocusChange={handleFocusChange}
                isActive={isActive}
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Card data-testid="card-visualization">
                <CardHeader>
                  <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    Interactive Visualization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <BrainSignalCanvas focusLevel={focusLevel} />
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className="h-full" data-testid="card-graph">
                <CardHeader>
                  <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    Signal History
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <SignalGraph signalHistory={signalHistory} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
