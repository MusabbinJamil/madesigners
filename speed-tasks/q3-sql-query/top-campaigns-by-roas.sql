-- Top campaigns by ROAS (Return on Ad Spend) per client
-- Uses window function RANK() OVER (PARTITION BY client) to rank campaigns within each client

WITH campaign_metrics AS (
  SELECT
    id,
    name,
    client,
    status,
    budget,
    spend,
    impressions,
    clicks,
    conversions,
    -- Calculate ROAS: revenue (conversions * avg order value $50) / spend
    CASE
      WHEN spend > 0 THEN ROUND((conversions * 50.0) / spend, 2)
      ELSE 0
    END AS roas,
    -- Calculate CTR
    CASE
      WHEN impressions > 0 THEN ROUND((clicks::DECIMAL / impressions) * 100, 2)
      ELSE 0
    END AS ctr,
    -- Budget utilization percentage
    CASE
      WHEN budget > 0 THEN ROUND((spend / budget) * 100, 1)
      ELSE 0
    END AS budget_utilization_pct
  FROM campaigns
  WHERE deleted_at IS NULL
    AND spend > 0
),
ranked AS (
  SELECT
    *,
    RANK() OVER (
      PARTITION BY client
      ORDER BY roas DESC
    ) AS roas_rank
  FROM campaign_metrics
)
SELECT
  roas_rank,
  name AS campaign_name,
  client,
  status,
  roas,
  ctr,
  budget_utilization_pct,
  spend,
  conversions
FROM ranked
WHERE roas_rank <= 3
ORDER BY client, roas_rank;
