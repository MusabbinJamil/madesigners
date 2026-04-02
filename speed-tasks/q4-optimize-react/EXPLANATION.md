# React Performance Optimization — Explanation

## Problem 1: Expensive Calculations on Every Render
**Before**: `totalSpend` and `totalImpressions` were computed with `.reduce()` on every single render, even if the `campaigns` array hadn't changed.  
**Fix**: Wrapped both calculations in `useMemo(() => ..., [campaigns])`. Now they only recalculate when the `campaigns` dependency changes.

## Problem 2: Unnecessary Re-filtering
**Before**: The `filtered` array was recalculated on every render, including renders triggered by selecting a campaign (which doesn't affect the filter).  
**Fix**: Wrapped in `useMemo(() => ..., [campaigns, filter])`. Filtering only re-runs when `campaigns` or `filter` changes.

## Problem 3: Inline Function Causes Child Re-renders
**Before**: `onSelect={(id) => setSelected(id)}` created a new function reference on every render. Even though `CampaignRow` received the same campaign data, the new function reference meant React treated it as a changed prop and re-rendered every row.  
**Fix**: 
1. Extracted the handler to `useCallback((id: string) => setSelected(id), [])` — stable reference across renders.
2. Wrapped `CampaignRow` in `React.memo()` — it now skips re-rendering when its props haven't changed.

## Impact
- Before: Every keystroke in the filter or every selection triggered a re-render of ALL rows and recalculation of ALL aggregates.
- After: Only affected rows re-render. Aggregates recalculate only when data changes. With 100+ campaigns, this is a significant improvement.
