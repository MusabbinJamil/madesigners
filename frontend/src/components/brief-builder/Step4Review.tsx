import { Loader2 } from 'lucide-react';
import type { BriefFormData } from '../../hooks/useBriefForm';

interface Props {
  data: BriefFormData;
  loading: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

function Field({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</dt>
      <dd className="mt-0.5 text-sm text-gray-900 dark:text-white">{value}</dd>
    </div>
  );
}

export default function Step4Review({ data, loading, onBack, onSubmit }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Review Your Brief</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Confirm everything looks good before generating</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 pb-2">
            Client Details
          </h3>
          <dl className="space-y-2">
            <Field label="Client" value={data.clientName} />
            <Field label="Industry" value={data.industry} />
            <Field label="Website" value={data.website} />
            <Field label="Competitors" value={data.competitors} />
          </dl>
        </div>

        <div className="space-y-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 pb-2">
            Campaign Objective
          </h3>
          <dl className="space-y-2">
            <Field label="Objective" value={data.objective} />
            <Field label="Audience" value={data.targetAudience} />
            <Field label="Budget" value={data.budget} />
            <Field label="Timeline" value={data.timeline} />
          </dl>
        </div>

        <div className="space-y-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 pb-2">
            Creative Preferences
          </h3>
          <dl className="space-y-2">
            <Field label="Tone" value={data.tone} />
            <Field label="Imagery" value={data.imagery} />
            <Field label="Colors" value={data.colorPalette} />
            <Field label="Do's" value={data.dos} />
            <Field label="Don'ts" value={data.donts} />
          </dl>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          disabled={loading}
          className="px-5 py-2 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={loading}
          className="flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? 'Generating...' : 'Generate Creative Direction'}
        </button>
      </div>
    </div>
  );
}
