import type { BriefFormData } from '../../hooks/useBriefForm';

interface Props {
  data: BriefFormData;
  onChange: (field: keyof BriefFormData, value: string) => void;
  onNext: () => void;
}

export default function Step1ClientDetails({ data, onChange, onNext }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Client Details</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Tell us about the client</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Client Name *
          </label>
          <input
            type="text"
            value={data.clientName}
            onChange={(e) => onChange('clientName', e.target.value)}
            placeholder="e.g. Luxe Cosmetics"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Industry *
          </label>
          <select
            value={data.industry}
            onChange={(e) => onChange('industry', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          >
            <option value="">Select industry</option>
            <option>Beauty & Cosmetics</option>
            <option>Technology</option>
            <option>Food & Beverage</option>
            <option>Fashion</option>
            <option>Healthcare</option>
            <option>Finance</option>
            <option>Real Estate</option>
            <option>Education</option>
            <option>Automotive</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Website
          </label>
          <input
            type="url"
            value={data.website}
            onChange={(e) => onChange('website', e.target.value)}
            placeholder="https://..."
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Key Competitors
          </label>
          <input
            type="text"
            value={data.competitors}
            onChange={(e) => onChange('competitors', e.target.value)}
            placeholder="Comma-separated"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onNext}
          disabled={!data.clientName || !data.industry}
          className="px-5 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}
