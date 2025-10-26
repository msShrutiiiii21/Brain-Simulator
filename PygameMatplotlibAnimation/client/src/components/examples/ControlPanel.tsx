import { useState } from 'react';
import ControlPanel from '../ControlPanel';

export default function ControlPanelExample() {
  const [focusLevel, setFocusLevel] = useState(0.5);

  return (
    <ControlPanel 
      focusLevel={focusLevel} 
      onFocusChange={setFocusLevel} 
      isActive={true}
    />
  );
}
