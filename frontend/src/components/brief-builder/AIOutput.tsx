import { RotateCcw, Plus } from 'lucide-react';
import PDFExport from './PDFExport';

interface AIOutputProps {
  content: string;
  onReset: () => void;
  onAddCampaign?: () => void;
}

export default function AIOutput({ content, onReset, onAddCampaign }: AIOutputProps) {
  // Simple markdown-like rendering
  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('# ')) {
        return <h1 key={i} className="text-2xl font-bold text-gray-900 dark:text-white mt-4 mb-2">{line.slice(2)}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={i} className="text-lg font-semibold text-gray-900 dark:text-white mt-4 mb-1">{line.slice(3)}</h2>;
      }
      if (line.startsWith('- **')) {
        const parts = line.slice(2).split('**');
        return (
          <li key={i} className="ml-4 text-sm text-gray-700 dark:text-gray-300 mb-1">
            <strong className="text-gray-900 dark:text-white">{parts[1]}</strong>
            {parts[2]}
          </li>
        );
      }
      if (line.match(/^\d+\.\s\*\*/)) {
        const match = line.match(/^(\d+\.)\s\*\*(.+?)\*\*:?\s*(.*)$/);
        if (match) {
          return (
            <li key={i} className="ml-4 text-sm text-gray-700 dark:text-gray-300 mb-2 list-decimal">
              <strong className="text-gray-900 dark:text-white">{match[2]}</strong>: {match[3]}
            </li>
          );
        }
      }
      if (line.trim() === '') return <div key={i} className="h-2" />;
      return <p key={i} className="text-sm text-gray-700 dark:text-gray-300 mb-1">{line}</p>;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">AI-Generated Creative Direction</h2>
        <div className="flex items-center gap-2">
          <PDFExport contentId="ai-output" />
          {onAddCampaign && (
            <button
              onClick={onAddCampaign}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Campaign
            </button>
          )}
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Start Over
          </button>
        </div>
      </div>

      <div
        id="ai-output"
        className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6"
      >
        {renderContent(content)}
      </div>
    </div>
  );
}
