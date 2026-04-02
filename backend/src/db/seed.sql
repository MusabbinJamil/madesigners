-- Seed data for Ad Agency Platform

-- Password is "password123" hashed with bcrypt
INSERT INTO users (id, email, password_hash, name, role) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'jane@adagency.com', '$2a$10$Ak8aGmAChOVTdQG3cXm9au2ItPwGgpexONBOvpzGJKZfW5Ln4MpIG', 'Jane Doe', 'account_manager'),
  ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'admin@adagency.com', '$2a$10$Ak8aGmAChOVTdQG3cXm9au2ItPwGgpexONBOvpzGJKZfW5Ln4MpIG', 'Admin User', 'admin');

INSERT INTO campaigns (id, name, client, status, budget, spend, impressions, clicks, conversions, start_date, end_date, created_by) VALUES
  ('c0000001-0000-0000-0000-000000000001', 'Summer Brand Refresh', 'Luxe Cosmetics', 'active', 45000, 32150, 1250000, 37500, 1875, '2026-03-01', '2026-06-30', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
  ('c0000001-0000-0000-0000-000000000002', 'Q2 Product Launch', 'Luxe Cosmetics', 'active', 80000, 41200, 2100000, 63000, 2520, '2026-04-01', '2026-06-30', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
  ('c0000001-0000-0000-0000-000000000003', 'Holiday Retargeting', 'TechVault', 'completed', 35000, 34800, 980000, 24500, 1470, '2025-11-15', '2026-01-15', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
  ('c0000001-0000-0000-0000-000000000004', 'App Install Drive', 'TechVault', 'active', 60000, 28900, 1800000, 54000, 3240, '2026-02-15', '2026-05-31', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
  ('c0000001-0000-0000-0000-000000000005', 'Brand Awareness Push', 'GreenLeaf Foods', 'paused', 25000, 12400, 650000, 13000, 520, '2026-03-10', '2026-05-10', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
  ('c0000001-0000-0000-0000-000000000006', 'Organic Social Strategy', 'GreenLeaf Foods', 'draft', 15000, 0, 0, 0, 0, '2026-05-01', '2026-07-31', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
  ('c0000001-0000-0000-0000-000000000007', 'Back-to-School Promo', 'Luxe Cosmetics', 'draft', 55000, 0, 0, 0, 0, '2026-07-15', '2026-09-15', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
  ('c0000001-0000-0000-0000-000000000008', 'Enterprise SaaS Campaign', 'TechVault', 'active', 120000, 67500, 3200000, 96000, 4800, '2026-01-01', '2026-06-30', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890');

-- Alert rules
INSERT INTO alert_rules (campaign_id, metric, operator, threshold, enabled) VALUES
  ('c0000001-0000-0000-0000-000000000001', 'spend_pct', '>', 0.7000, true),
  ('c0000001-0000-0000-0000-000000000004', 'spend_pct', '>', 0.8000, true),
  ('c0000001-0000-0000-0000-000000000005', 'ctr', '<', 2.0000, true),
  ('c0000001-0000-0000-0000-000000000008', 'conversions', '>', 4500.0000, true);

-- Sample alerts
INSERT INTO alerts (campaign_id, type, message, threshold_value, actual_value, is_read) VALUES
  ('c0000001-0000-0000-0000-000000000001', 'budget_warning', 'Summer Brand Refresh has spent 71% of its budget', 0.7000, 0.7144, false),
  ('c0000001-0000-0000-0000-000000000005', 'performance_drop', 'Brand Awareness Push CTR dropped below 2%', 2.0000, 2.0000, false),
  ('c0000001-0000-0000-0000-000000000008', 'goal_reached', 'Enterprise SaaS Campaign hit conversion target', 4500.0000, 4800.0000, false);
