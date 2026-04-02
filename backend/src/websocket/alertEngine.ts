import type { Server as SocketIOServer } from 'socket.io';
import pool from '../db/pool.js';

interface AlertRule {
  id: string;
  campaign_id: string;
  metric: string;
  operator: string;
  threshold: number;
}

interface Campaign {
  id: string;
  name: string;
  budget: number;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
}

function getMetricValue(campaign: Campaign, metric: string): number {
  switch (metric) {
    case 'spend_pct':
      return campaign.budget > 0 ? campaign.spend / campaign.budget : 0;
    case 'ctr':
      return campaign.impressions > 0 ? (campaign.clicks / campaign.impressions) * 100 : 0;
    case 'conversions':
      return campaign.conversions;
    case 'spend':
      return campaign.spend;
    default:
      return 0;
  }
}

function evaluateRule(value: number, operator: string, threshold: number): boolean {
  switch (operator) {
    case '>': return value > threshold;
    case '<': return value < threshold;
    case '>=': return value >= threshold;
    case '<=': return value <= threshold;
    default: return false;
  }
}

function buildAlertMessage(campaign: Campaign, rule: AlertRule, actualValue: number): string {
  switch (rule.metric) {
    case 'spend_pct':
      return `${campaign.name} has spent ${Math.round(actualValue * 100)}% of its budget`;
    case 'ctr':
      return `${campaign.name} CTR ${rule.operator === '<' ? 'dropped below' : 'exceeded'} ${rule.threshold}%`;
    case 'conversions':
      return `${campaign.name} ${rule.operator === '>' ? 'hit' : 'fell below'} ${rule.threshold} conversions`;
    default:
      return `${campaign.name}: ${rule.metric} is ${actualValue} (threshold: ${rule.operator} ${rule.threshold})`;
  }
}

export function startAlertEngine(io: SocketIOServer) {
  const CHECK_INTERVAL = 30_000; // 30 seconds

  async function checkAlerts() {
    try {
      const rulesResult = await pool.query(
        'SELECT * FROM alert_rules WHERE enabled = true'
      );
      const rules: AlertRule[] = rulesResult.rows;

      for (const rule of rules) {
        const campResult = await pool.query(
          'SELECT * FROM campaigns WHERE id = $1 AND deleted_at IS NULL',
          [rule.campaign_id]
        );
        const campaign = campResult.rows[0] as Campaign | undefined;
        if (!campaign) continue;

        const actualValue = getMetricValue(campaign, rule.metric);
        if (evaluateRule(actualValue, rule.operator, rule.threshold)) {
          const message = buildAlertMessage(campaign, rule, actualValue);

          // Insert alert into DB
          const alertResult = await pool.query(
            `INSERT INTO alerts (campaign_id, type, message, threshold_value, actual_value)
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [rule.campaign_id, rule.metric, message, rule.threshold, actualValue]
          );

          // Emit to all connected clients
          io.emit('new_alert', alertResult.rows[0]);
        }
      }
    } catch (err) {
      console.error('Alert engine error:', err);
    }
  }

  // Run on startup, then every CHECK_INTERVAL
  checkAlerts();
  setInterval(checkAlerts, CHECK_INTERVAL);
}
