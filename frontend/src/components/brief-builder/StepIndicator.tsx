import { Check } from 'lucide-react';

const stepLabels = ['Client Details', 'Objectives', 'Creative Prefs', 'Review'];

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  onStepClick: (step: number) => void;
}

export default function StepIndicator({ currentStep, totalSteps, onStepClick }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {stepLabels.slice(0, totalSteps).map((label, i) => {
        const stepNum = i + 1;
        const isCompleted = stepNum < currentStep;
        const isCurrent = stepNum === currentStep;

        return (
          <div key={label} className="flex items-center">
            <button
              onClick={() => onStepClick(stepNum)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                isCurrent
                  ? 'bg-brand-600 text-white'
                  : isCompleted
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
              }`}
            >
              {isCompleted ? <Check className="w-3.5 h-3.5" /> : <span>{stepNum}</span>}
              <span className="hidden sm:inline">{label}</span>
            </button>
            {i < totalSteps - 1 && (
              <div className={`w-8 h-0.5 mx-1 ${isCompleted ? 'bg-green-400' : 'bg-gray-300 dark:bg-gray-700'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
