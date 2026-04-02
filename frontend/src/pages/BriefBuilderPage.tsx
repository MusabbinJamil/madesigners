import { useNavigate } from 'react-router-dom';
import { useBriefForm } from '../hooks/useBriefForm';
import StepIndicator from '../components/brief-builder/StepIndicator';
import Step1ClientDetails from '../components/brief-builder/Step1ClientDetails';
import Step2CampaignObjective from '../components/brief-builder/Step2CampaignObjective';
import Step3CreativePrefs from '../components/brief-builder/Step3CreativePrefs';
import Step4Review from '../components/brief-builder/Step4Review';
import AIOutput from '../components/brief-builder/AIOutput';

export default function BriefBuilderPage() {
  const brief = useBriefForm();
  const navigate = useNavigate();

  const handleAddCampaign = () => {
    navigate('/campaigns');
  };

  if (brief.aiOutput) {
    return <AIOutput content={brief.aiOutput} onReset={brief.reset} onAddCampaign={handleAddCampaign} />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI Brief Builder</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Create a creative brief and let AI generate your campaign direction
        </p>
      </div>

      <StepIndicator
        currentStep={brief.step}
        totalSteps={brief.totalSteps}
        onStepClick={brief.goToStep}
      />

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        {brief.step === 1 && (
          <Step1ClientDetails data={brief.formData} onChange={brief.updateField} onNext={brief.nextStep} />
        )}
        {brief.step === 2 && (
          <Step2CampaignObjective data={brief.formData} onChange={brief.updateField} onNext={brief.nextStep} onBack={brief.prevStep} />
        )}
        {brief.step === 3 && (
          <Step3CreativePrefs data={brief.formData} onChange={brief.updateField} onNext={brief.nextStep} onBack={brief.prevStep} />
        )}
        {brief.step === 4 && (
          <Step4Review data={brief.formData} loading={brief.loading} onBack={brief.prevStep} onSubmit={brief.submitBrief} />
        )}
      </div>
    </div>
  );
}
