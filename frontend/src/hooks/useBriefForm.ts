import { useState, useEffect } from 'react';

export interface BriefFormData {
  // Step 1 — Client Details
  clientName: string;
  industry: string;
  website: string;
  competitors: string;

  // Step 2 — Campaign Objective
  objective: string;
  targetAudience: string;
  budget: string;
  timeline: string;

  // Step 3 — Creative Preferences
  tone: string;
  imagery: string;
  colorPalette: string;
  dos: string;
  donts: string;
}

const initialData: BriefFormData = {
  clientName: '',
  industry: '',
  website: '',
  competitors: '',
  objective: '',
  targetAudience: '',
  budget: '',
  timeline: '',
  tone: '',
  imagery: '',
  colorPalette: '',
  dos: '',
  donts: '',
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function generateFallbackOutput(formData: BriefFormData): string {
  const toneDesc = formData.tone || 'Professional';
  const budget = formData.budget || '$25K–$50K';

  return (
    `# Creative Direction for ${formData.clientName}\n\n` +
    `## Campaign Title Suggestion\n` +
    `**"${formData.clientName}: ${formData.objective ? formData.objective.split(' ').slice(0, 4).join(' ') : 'Elevate Your Brand'} — Reimagined"**\n\n` +
    `## Headline Options\n` +
    `1. **"Transform Your ${formData.industry || 'Industry'} Experience with ${formData.clientName}"** — Positions the brand as an innovator\n` +
    `2. **"Built for ${formData.targetAudience || 'You'}. Designed to Perform."** — Speaks directly to the audience\n` +
    `3. **"The Future of ${formData.industry || 'Your Industry'} Starts Here"** — Aspirational, forward-looking hook\n\n` +
    `## Tone of Voice Guide\n` +
    `- **Primary Tone**: ${toneDesc}\n` +
    `- **Voice Characteristics**: ${toneDesc === 'Professional' ? 'Authoritative yet approachable, data-driven, confident' : toneDesc === 'Playful' ? 'Witty, energetic, conversational, uses humor naturally' : toneDesc === 'Luxurious' ? 'Refined, aspirational, exclusive, sensory-rich language' : toneDesc === 'Bold' ? 'Provocative, direct, unapologetic, high-energy' : `${toneDesc} — consistent, authentic, and audience-aware`}\n` +
    `- **Do**: ${formData.dos || 'Maintain brand consistency, use authentic language'}\n` +
    `- **Don't**: ${formData.donts || 'Use jargon, overcomplicate messaging, be generic'}\n\n` +
    `## Recommended Channels & Budget Allocation\n` +
    `Based on a ${budget} budget over ${formData.timeline || 'the campaign period'}:\n\n` +
    `1. **Paid Social (Instagram & Meta)** — 35% of budget\n` +
    `2. **Google Search & Display Ads** — 25% of budget\n` +
    `3. **Video (YouTube & TikTok)** — 20% of budget\n` +
    `4. **Email & Retargeting** — 12% of budget\n` +
    `5. **Influencer & Partnerships** — 8% of budget\n\n` +
    `## Key Visual Direction\n` +
    `**Hero Image Concept**: ${formData.imagery ? formData.imagery : `A cinematic, wide-angle shot capturing the essence of ${formData.clientName}'s brand identity`}. ` +
    `The hero visual should feature ${formData.targetAudience || 'the target audience'} in an aspirational, real-world setting — ` +
    `using a ${formData.colorPalette || 'brand-aligned'} color palette with natural lighting and shallow depth of field to draw focus. ` +
    `The composition should evoke ${toneDesc.toLowerCase()} energy while leaving space for headline overlay. ` +
    `Supporting visuals should follow a cohesive ${formData.imagery || 'modern, editorial'} style across all channels.\n\n` +
    `## Competitive Positioning\n` +
    `Differentiating from ${formData.competitors || 'key competitors'} through authentic storytelling and data-driven creative optimization.`
  );
}

const STORAGE_KEY = 'brief_form_state';

function loadState(): { step: number; formData: BriefFormData; aiOutput: string | null } | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveState(step: number, formData: BriefFormData, aiOutput: string | null) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, formData, aiOutput }));
}

export function useBriefForm() {
  const saved = loadState();
  const [step, setStep] = useState(saved?.step ?? 1);
  const [formData, setFormData] = useState<BriefFormData>(saved?.formData ?? initialData);
  const [aiOutput, setAiOutput] = useState<string | null>(saved?.aiOutput ?? null);
  const [loading, setLoading] = useState(false);

  const totalSteps = 4;

  useEffect(() => {
    saveState(step, formData, aiOutput);
  }, [step, formData, aiOutput]);

  const updateField = (field: keyof BriefFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));
  const goToStep = (s: number) => setStep(s);

  const submitBrief = async () => {
    setLoading(true);

    const token = localStorage.getItem('auth_token');

    // Try backend API first (uses OpenAI if user has key, or returns fallback)
    if (token) {
      try {
        const res = await fetch(`${API_URL}/generate/brief`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ formData }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.content) {
            setAiOutput(data.content);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Backend unavailable, fall through to local fallback
      }
    }

    // Local fallback (hardcoded template)
    await new Promise((r) => setTimeout(r, 1500));
    setAiOutput(generateFallbackOutput(formData));
    setLoading(false);
  };

  const reset = () => {
    setStep(1);
    setFormData(initialData);
    setAiOutput(null);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  return {
    step,
    totalSteps,
    formData,
    aiOutput,
    loading,
    updateField,
    nextStep,
    prevStep,
    goToStep,
    submitBrief,
    reset,
  };
}
