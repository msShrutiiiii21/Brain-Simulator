import { useState } from 'react';
import BrainSignalCanvas from '../BrainSignalCanvas';

export default function BrainSignalCanvasExample() {
  const [focusLevel, setFocusLevel] = useState(0.5);

  return (
    <div className="space-y-4">
      <BrainSignalCanvas focusLevel={focusLevel} />
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={focusLevel}
        onChange={(e) => setFocusLevel(parseFloat(e.target.value))}
        className="w-full"
      />
    </div>
  );
}
