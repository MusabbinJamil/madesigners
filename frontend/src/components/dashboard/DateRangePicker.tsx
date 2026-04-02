import { useState } from 'react';
import { Calendar } from 'lucide-react';

const presets = [
  { label: 'Last 7 days', days: 7 },
  { label: 'Last 14 days', days: 14 },
  { label: 'Last 30 days', days: 30 },
  { label: 'Last 90 days', days: 90 },
];

interface DateRangePickerProps {
  onRangeChange?: (from: Date, to: Date) => void;
}

export default function DateRangePicker({ onRangeChange }: DateRangePickerProps) {
  const [active, setActive] = useState(2); // default: Last 30 days
  const [showCustom, setShowCustom] = useState(false);
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');

  const selectPreset = (index: number) => {
    setActive(index);
    setShowCustom(false);
    const to = new Date();
    const from = new Date();
    from.setDate(from.getDate() - presets[index].days);
    onRangeChange?.(from, to);
  };

  const applyCustom = () => {
    if (customFrom && customTo) {
      onRangeChange?.(new Date(customFrom), new Date(customTo));
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {presets.map((preset, i) => (
        <button
          key={preset.label}
          onClick={() => selectPreset(i)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
            active === i && !showCustom
              ? 'bg-brand-600 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          {preset.label}
        </button>
      ))}
      <button
        onClick={() => { setShowCustom(true); setActive(-1); }}
        className={`flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
          showCustom
            ? 'bg-brand-600 text-white'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        <Calendar className="w-3.5 h-3.5" />
        Custom
      </button>
      {showCustom && (
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={customFrom}
            onChange={(e) => setCustomFrom(e.target.value)}
            className="px-2 py-1.5 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
          />
          <span className="text-xs text-gray-400">to</span>
          <input
            type="date"
            value={customTo}
            onChange={(e) => setCustomTo(e.target.value)}
            className="px-2 py-1.5 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
          />
          <button
            onClick={applyCustom}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
}
