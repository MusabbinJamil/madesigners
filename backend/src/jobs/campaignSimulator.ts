import pool from '../db/pool.js';

/**
 * Simulates realistic hourly campaign metric updates for active campaigns.
 * Bumps impressions, clicks, conversions, and spend based on budget remaining.
 */
async function simulateCampaignActivity() {
  try {
    const result = await pool.query(
      `SELECT id, budget, spend, impressions, clicks, conversions
       FROM campaigns
       WHERE status = 'active' AND deleted_at IS NULL AND spend < budget`
    );

    if (result.rows.length === 0) {
      console.log('[Simulator] No active campaigns to update');
      return;
    }

    for (const campaign of result.rows) {
      const budgetRemaining = campaign.budget - campaign.spend;
      if (budgetRemaining <= 0) continue;

      // Hourly spend: 0.5%-2% of total budget, capped at remaining
      const spendRate = 0.005 + Math.random() * 0.015;
      const hourlySpend = Math.min(
        parseFloat((campaign.budget * spendRate).toFixed(2)),
        budgetRemaining
      );

      // Impressions: roughly $5-15 CPM
      const cpm = 5 + Math.random() * 10;
      const newImpressions = Math.round((hourlySpend / cpm) * 1000);

      // CTR: 1.5%-4%
      const ctr = 0.015 + Math.random() * 0.025;
      const newClicks = Math.round(newImpressions * ctr);

      // Conversion rate: 2%-8% of clicks
      const convRate = 0.02 + Math.random() * 0.06;
      const newConversions = Math.round(newClicks * convRate);

      await pool.query(
        `UPDATE campaigns SET
           spend = spend + $1,
           impressions = impressions + $2,
           clicks = clicks + $3,
           conversions = conversions + $4,
           updated_at = NOW()
         WHERE id = $5`,
        [hourlySpend, newImpressions, newClicks, newConversions, campaign.id]
      );
    }

    console.log(`[Simulator] Updated ${result.rows.length} active campaigns`);
  } catch (err) {
    console.error('[Simulator] Error:', err);
  }
}

let intervalId: ReturnType<typeof setInterval> | null = null;

export function startCampaignSimulator() {
  // Run immediately on startup
  simulateCampaignActivity();

  // Then every hour
  intervalId = setInterval(simulateCampaignActivity, 60 * 60 * 1000);
  console.log('[Simulator] Campaign simulator started (runs every hour)');
}

export function stopCampaignSimulator() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
