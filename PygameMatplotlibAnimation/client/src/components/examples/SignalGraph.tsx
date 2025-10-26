import SignalGraph from '../SignalGraph';

export default function SignalGraphExample() {
  const mockHistory = Array.from({ length: 50 }, (_, i) => 
    0.5 + 0.3 * Math.sin(i * 0.2) + Math.random() * 0.1
  );

  return <SignalGraph signalHistory={mockHistory} />;
}
