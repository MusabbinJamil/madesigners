import { Router } from 'express';

const router = Router();

// POST /generate/copy — SSE streaming response
router.post('/copy', (req, res) => {
  const { clientName, industry, objective, tone, audience } = req.body;

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Request-ID', req.requestId || 'unknown');

  // Mock AI-generated creative copy — streamed word by word
  const copy = [
    `# Creative Brief: ${clientName || 'Your Brand'}\n\n`,
    `## Campaign Direction\n`,
    `For the ${industry || 'consumer'} market, `,
    `we recommend a ${tone || 'bold'} approach `,
    `that speaks directly to ${audience || 'your target audience'}.\n\n`,
    `## Headline Options\n`,
    `1. "Elevate Your Every Day" — aspirational, clean\n`,
    `2. "The Future Starts Here" — forward-looking, tech-savvy\n`,
    `3. "Made Different. Made Better." — competitive, confident\n\n`,
    `## Body Copy\n`,
    `${clientName || 'Your brand'} isn't just another name in ${industry || 'the industry'}. `,
    `It's a promise — that every product, every touchpoint, `,
    `every experience delivers something worth remembering.\n\n`,
    `## Call to Action\n`,
    `"Discover What's Possible" | "Start Your Journey" | "See the Difference"\n\n`,
    `## Objective Alignment\n`,
    `This creative direction directly supports the goal: ${objective || 'driving brand awareness and conversions'}.`,
  ];

  let index = 0;
  const interval = setInterval(() => {
    if (index < copy.length) {
      res.write(`data: ${JSON.stringify({ text: copy[index] })}\n\n`);
      index++;
    } else {
      res.write('data: [DONE]\n\n');
      clearInterval(interval);
      res.end();
    }
  }, 200);

  req.on('close', () => clearInterval(interval));
});

// POST /generate/social — Generate social media posts
router.post('/social', (req, res) => {
  const { clientName, platform, tone } = req.body;

  const posts: Record<string, string[]> = {
    instagram: [
      `✨ ${clientName || 'Brand'} is redefining what's possible. New collection dropping soon — you're not ready. #NewEra`,
      `Behind every great product is an even greater story. Discover ours. Link in bio. 🔗`,
      `Your daily reminder that ${clientName || 'great brands'} don't follow trends — they set them. 💫`,
    ],
    twitter: [
      `Big things are coming from ${clientName || 'us'}. Stay tuned. 👀`,
      `"Innovation isn't about being first. It's about being unforgettable." — That's our philosophy at ${clientName || 'Brand'}.`,
      `New drop alert 🚨 ${clientName || 'Brand'} just changed the game. Again.`,
    ],
    linkedin: [
      `Proud to announce ${clientName || "our client's"} latest campaign — a masterclass in ${tone || 'modern'} storytelling that drove 3x engagement.`,
      `The future of ${clientName || 'brand'} marketing isn't about more ads. It's about better stories. Here's how we approached it →`,
    ],
  };

  const selectedPlatform = (platform || 'instagram').toLowerCase();
  const result = posts[selectedPlatform] || posts.instagram;

  res.json({
    platform: selectedPlatform,
    posts: result,
    generatedAt: new Date().toISOString(),
  });
});

// POST /generate/hashtags — Generate hashtags
router.post('/hashtags', (req, res) => {
  const { industry, campaign, count = 10 } = req.body;

  const base = [
    `#${(industry || 'brand').replace(/\s+/g, '')}`,
    '#MarketingStrategy',
    '#CreativeCampaign',
    '#BrandStorytelling',
    '#DigitalMarketing',
    '#ContentCreation',
    '#SocialMediaMarketing',
    '#BrandAwareness',
    '#CampaignLaunch',
    '#CreativeDirection',
    '#AdAgency',
    '#MarketingTips',
    '#GrowthMarketing',
    '#BrandIdentity',
    '#ContentStrategy',
  ];

  if (campaign) {
    base.unshift(`#${campaign.replace(/\s+/g, '')}`);
  }

  res.json({
    hashtags: base.slice(0, Math.min(count, 15)),
    generatedAt: new Date().toISOString(),
  });
});

export default router;
