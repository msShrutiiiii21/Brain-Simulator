import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
);

interface SignalGraphProps {
  signalHistory: number[];
}

export default function SignalGraph({ signalHistory }: SignalGraphProps) {
  const chartRef = useRef<ChartJS<'line'>>(null);

  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.update('none');
    }
  }, [signalHistory]);

  const displayData = signalHistory.slice(-100);
  const labels = displayData.map((_, i) => i.toString());

  const data = {
    labels,
    datasets: [
      {
        label: 'Focus Level',
        data: displayData,
        borderColor: 'hsl(210, 85%, 48%)',
        backgroundColor: 'hsla(210, 85%, 48%, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Time',
          color: 'hsl(210, 10%, 70%)',
          font: {
            size: 12,
            weight: 500,
          },
        },
        grid: {
          color: 'hsla(210, 6%, 88%, 0.15)',
        },
        ticks: {
          color: 'hsl(210, 10%, 60%)',
          maxTicksLimit: 10,
        },
      },
      y: {
        display: true,
        min: 0,
        max: 1,
        title: {
          display: true,
          text: 'Signal Level',
          color: 'hsl(210, 10%, 70%)',
          font: {
            size: 12,
            weight: 500,
          },
        },
        grid: {
          color: 'hsla(210, 6%, 88%, 0.15)',
        },
        ticks: {
          color: 'hsl(210, 10%, 60%)',
          stepSize: 0.2,
        },
      },
    },
  };

  return (
    <div className="h-full w-full" data-testid="graph-signal-history">
      <Line ref={chartRef} data={data} options={options} />
    </div>
  );
}
