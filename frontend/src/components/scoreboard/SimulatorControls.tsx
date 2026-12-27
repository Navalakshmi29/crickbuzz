import { FastForward, Play } from 'lucide-react';
import { Button } from '../common/Button.tsx';

interface SimulatorControlsProps {
  disabled: boolean;
  simulating: boolean;
  onSimulate: (count: number) => void;
}

export function SimulatorControls({ disabled, simulating, onSimulate }: SimulatorControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" disabled={disabled || simulating} onClick={() => onSimulate(1)}>
        <Play className="h-3.5 w-3.5" />
        {simulating ? 'Bowling...' : 'Bowl Next Ball'}
      </Button>
      <Button
        size="sm"
        variant="secondary"
        disabled={disabled || simulating}
        onClick={() => onSimulate(6)}
      >
        <FastForward className="h-3.5 w-3.5" />
        Simulate Over
      </Button>
    </div>
  );
}
