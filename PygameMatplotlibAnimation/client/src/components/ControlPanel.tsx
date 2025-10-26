import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Keyboard } from 'lucide-react';

interface ControlPanelProps {
  focusLevel: number;
  onFocusChange: (value: number) => void;
  isActive: boolean;
}

export default function ControlPanel({ focusLevel, onFocusChange, isActive }: ControlPanelProps) {
  return (
    <div className="space-y-6">
      <Card data-testid="card-signal-value">
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
          <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Current Signal
          </CardTitle>
          {isActive && (
            <Badge variant="default" className="text-xs" data-testid="badge-active">
              <Activity className="h-3 w-3 mr-1" />
              ACTIVE
            </Badge>
          )}
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-mono font-semibold" data-testid="text-focus-value">
            {focusLevel.toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Focus Level (0.00 - 1.00)
          </p>
        </CardContent>
      </Card>

      <Card data-testid="card-slider-control">
        <CardHeader>
          <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Signal Control
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="focus-slider" className="text-sm font-medium">
              Adjust Focus Level
            </label>
            <input
              id="focus-slider"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={focusLevel}
              onChange={(e) => onFocusChange(parseFloat(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              data-testid="input-focus-slider"
              aria-label={`Focus level: ${focusLevel.toFixed(2)}`}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0.00</span>
              <span>0.50</span>
              <span>1.00</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="card-keyboard-instructions">
        <CardHeader>
          <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground flex items-center gap-2">
            <Keyboard className="h-4 w-4" />
            Keyboard Controls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between py-1 border-b border-border">
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">↑</kbd>
                <span className="text-muted-foreground">Up Arrow</span>
              </div>
              <span className="text-foreground">Increase</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-border">
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">↓</kbd>
                <span className="text-muted-foreground">Down Arrow</span>
              </div>
              <span className="text-foreground">Decrease</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">R</kbd>
                <span className="text-muted-foreground">Reset</span>
              </div>
              <span className="text-foreground">Reset to 0.50</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
