import type { BriefFormData } from '../../hooks/useBriefForm';

interface Props {
  data: BriefFormData;
  onChange: (field: keyof BriefFormData, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const toneOptions = ['Professional', 'Playful', 'Luxurious', 'Bold', 'Minimalist', 'Warm', 'Edgy', 'Inspirational'];

export default function Step3CreativePrefs({ data, onChange, onNext, onBack }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Creative Preferences</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Guide the creative direction</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tone & Voice
          </label>
          <div className="flex flex-wrap gap-2">
            {toneOptions.map((tone) => (
              <button
                key={tone}
                onClick={() => onChange('tone', tone)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  data.tone === tone
                    ? 'bg-brand-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Imagery Style
          </label>
          <input
            type="text"
            value={data.imagery}
            onChange={(e) => onChange('imagery', e.target.value)}
            placeholder="e.g. Lifestyle photography, vibrant colors, natural lighting"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Color Palette
          </label>
          <input
            type="text"
            value={data.colorPalette}
            onChange={(e) => onChange('colorPalette', e.target.value)}
            placeholder="e.g. Soft pastels, rose gold accents"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Do's
            </label>
            <textarea
              value={data.dos}
              onChange={(e) => onChange('dos', e.target.value)}
              placeholder="Things to include or emphasize..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Don'ts
            </label>
            <textarea
              value={data.donts}
              onChange={(e) => onChange('donts', e.target.value)}
              placeholder="Things to avoid..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-5 py-2 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="px-5 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
        >
          Review Brief
        </button>
      </div>
    </div>
  );
}
