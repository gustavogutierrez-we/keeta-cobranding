import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/* ── Types ── */
export interface BrandMetrics {
  investment: number;
  impressions: number;
  clicks: number;
  views3s: number;
  views100: number;
  cpm: number;
  ctr: number;
  vtr: number;
  vtr100: number;
}

export interface BrandRow {
  brand: string;
  brandDisplay: string;
  plan: BrandMetrics;
  real: BrandMetrics;
  deliveryPct: {
    investment: number;
    impressions: number;
    clicks: number;
    views3s: number;
    views100: number;
    cpm: number;
  };
  /** Earliest date this brand's ads ran (from fct_co_branding_ads), or null if no real data */
  startDate: string | null;
  /** Latest date this brand's ads ran (from fct_co_branding_ads), or null if no real data */
  endDate: string | null;
}

export interface DailyRow {
  date: string;
  spend: number;
  impressions: number;
  clicks: number;
}

export interface CoBrandingData {
  brands: BrandRow[];
  totals: { plan: BrandMetrics; real: BrandMetrics; deliveryPct: BrandRow["deliveryPct"] };
  dailyTrend: DailyRow[];
  availableBrands: string[];
}

const EMPTY_METRICS: BrandMetrics = { investment: 0, impressions: 0, clicks: 0, views3s: 0, views100: 0, cpm: 0, ctr: 0, vtr: 0, vtr100: 0 };

const EMPTY: CoBrandingData = {
  brands: [],
  totals: { plan: { ...EMPTY_METRICS }, real: { ...EMPTY_METRICS }, deliveryPct: { investment: 0, impressions: 0, clicks: 0, views3s: 0, views100: 0, cpm: 0 } },
  dailyTrend: [],
  availableBrands: [],
};

const safe = (n: any): number => {
  if (n == null) return 0;
  const num = Number(n);
  return isNaN(num) ? 0 : num;
};

const calcDerived = (inv: number, impr: number, clicks: number, v3s: number, v100: number): Pick<BrandMetrics, "cpm" | "ctr" | "vtr" | "vtr100"> => ({
  cpm: impr > 0 ? (inv / impr) * 1000 : 0,
  ctr: impr > 0 ? (clicks / impr) * 100 : 0,
  vtr: impr > 0 ? (v3s / impr) * 100 : 0,
  vtr100: impr > 0 ? (v100 / impr) * 100 : 0,
});

const deliveryPct = (plan: number, real: number) => plan > 0 ? (real / plan) * 100 : 0;

/* ── Fetch functions ── */
const fetchPlan = async () => {
  const { data, error } = await supabase.from("fct_co_branding_media_plan2026").select("*");
  if (error) throw new Error(error.message);
  return data || [];
};

const fetchAds = async () => {
  const allRows: any[] = [];
  const PAGE_SIZE = 1000;
  let from = 0;
  while (true) {
    const { data, error } = await supabase
      .from("fct_co_branding_ads")
      .select("*")
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) break;
    allRows.push(...data);
    if (data.length < PAGE_SIZE) break;
    from += PAGE_SIZE;
  }
  return allRows;
};

/* ── Hook ── */
export function useCobranding(selectedBrands?: string[], dateFrom?: Date, dateTo?: Date) {
  const { data: planRows, isLoading: planLoading, error: planError } = useQuery({
    queryKey: ["fct_co_branding_media_plan2026"],
    queryFn: fetchPlan,
    refetchInterval: 30000,
    refetchOnWindowFocus: true,
    staleTime: 10000,
  });

  const { data: adsRows, isLoading: adsLoading, error: adsError } = useQuery({
    queryKey: ["fct_co_branding_ads"],
    queryFn: fetchAds,
    refetchInterval: 30000,
    refetchOnWindowFocus: true,
    staleTime: 10000,
  });

  const loading = planLoading || adsLoading;
  const error = planError?.message || adsError?.message || null;

  const data: CoBrandingData = useMemo(() => {
    if (!planRows || !adsRows) return EMPTY;

    // Date filter helper
    const inRange = (dateStr: string) => {
      if (!dateFrom && !dateTo) return true;
      const d = new Date(dateStr + "T12:00:00");
      if (dateFrom && d < dateFrom) return false;
      if (dateTo) { const end = new Date(dateTo); end.setHours(23, 59, 59, 999); if (d > end) return false; }
      return true;
    };

    // Filter ads by date range
    const filteredAds = (dateFrom || dateTo) ? adsRows.filter(r => r.date && inRange(String(r.date))) : adsRows;

    // 1. Aggregate plan by brand (uppercase key)
    const planMap: Record<string, { investment: number; impressions: number; clicks: number; views3s: number; views100: number; display: string }> = {};
    // Log first plan row for debugging column names
    if (planRows.length > 0) {
      console.log("[useCobranding] Plan row sample:", JSON.stringify(planRows[0]));
    }

    planRows.forEach(r => {
      const key = (r.brand || "").toUpperCase().trim();
      if (!key) return;
      if (!planMap[key]) planMap[key] = { investment: 0, impressions: 0, clicks: 0, views3s: 0, views100: 0, display: r.brand };
      // Try valor_liquido first, then marco as fallback, then derive from cpm * impressoes / 1000
      const inv = safe(r.valor_liquido) || safe(r.marco) || (safe(r.cpm) * safe(r.impressoes) / 1000);
      planMap[key].investment += inv;
      planMap[key].impressions += safe(r.impressoes);
      planMap[key].clicks += safe(r.cliques);
      planMap[key].views3s += safe(r.views_3s);
      planMap[key].views100 += safe(r.views_100pct);
    });

    // 2. Aggregate real by brand (uppercase key) + track date range
    const realMap: Record<string, { investment: number; impressions: number; clicks: number; views3s: number; views100: number; display: string; minDate: string | null; maxDate: string | null }> = {};
    filteredAds.forEach(r => {
      const key = (r.brand || "").toUpperCase().trim();
      if (!key) return;
      if (!realMap[key]) realMap[key] = { investment: 0, impressions: 0, clicks: 0, views3s: 0, views100: 0, display: r.brand, minDate: null, maxDate: null };
      realMap[key].investment += safe(r.spend);
      realMap[key].impressions += safe(r.impressions);
      realMap[key].clicks += safe(r.clicks);
      realMap[key].views3s += safe(r.views_3s);
      realMap[key].views100 += safe(r.views_100pct);
      if (r.date) {
        const d = String(r.date);
        if (!realMap[key].minDate || d < realMap[key].minDate!) realMap[key].minDate = d;
        if (!realMap[key].maxDate || d > realMap[key].maxDate!) realMap[key].maxDate = d;
      }
    });

    // 3. Merge brands
    const allKeys = new Set([...Object.keys(planMap), ...Object.keys(realMap)]);
    const availableBrands: string[] = [];
    const brands: BrandRow[] = [];

    allKeys.forEach(key => {
      const p = planMap[key];
      const r = realMap[key];
      const display = p?.display || r?.display || key;
      availableBrands.push(display);

      const planMetrics: BrandMetrics = p ? {
        investment: p.investment, impressions: p.impressions, clicks: p.clicks, views3s: p.views3s, views100: p.views100,
        ...calcDerived(p.investment, p.impressions, p.clicks, p.views3s, p.views100),
      } : { ...EMPTY_METRICS };

      const realMetrics: BrandMetrics = r ? {
        investment: r.investment, impressions: r.impressions, clicks: r.clicks, views3s: r.views3s, views100: r.views100,
        ...calcDerived(r.investment, r.impressions, r.clicks, r.views3s, r.views100),
      } : { ...EMPTY_METRICS };

      brands.push({
        brand: key,
        brandDisplay: display,
        plan: planMetrics,
        real: realMetrics,
        deliveryPct: {
          investment: deliveryPct(planMetrics.investment, realMetrics.investment),
          impressions: deliveryPct(planMetrics.impressions, realMetrics.impressions),
          clicks: deliveryPct(planMetrics.clicks, realMetrics.clicks),
          views3s: deliveryPct(planMetrics.views3s, realMetrics.views3s),
          views100: deliveryPct(planMetrics.views100, realMetrics.views100),
          cpm: deliveryPct(planMetrics.cpm, realMetrics.cpm),
        },
        startDate: r?.minDate ?? null,
        endDate: r?.maxDate ?? null,
      });
    });

    availableBrands.sort();

    // 4. Filter by selected brands (multi-select; empty array = all brands)
    // Special sentinel: ["__none__"] means explicitly "no brand selected"
    const isExplicitNone = selectedBrands && selectedBrands.length === 1 && selectedBrands[0] === "__none__";
    const selectedSet = !isExplicitNone && selectedBrands && selectedBrands.length > 0
      ? new Set(selectedBrands.map(b => b.toUpperCase().trim()))
      : null;
    const filteredBrands = isExplicitNone
      ? []
      : selectedSet
        ? brands.filter(b => selectedSet.has(b.brand))
        : brands;

    // 5. Totals
    const totalPlan = filteredBrands.reduce((acc, b) => ({
      investment: acc.investment + b.plan.investment,
      impressions: acc.impressions + b.plan.impressions,
      clicks: acc.clicks + b.plan.clicks,
      views3s: acc.views3s + b.plan.views3s,
      views100: acc.views100 + b.plan.views100,
    }), { investment: 0, impressions: 0, clicks: 0, views3s: 0, views100: 0 });

    const totalReal = filteredBrands.reduce((acc, b) => ({
      investment: acc.investment + b.real.investment,
      impressions: acc.impressions + b.real.impressions,
      clicks: acc.clicks + b.real.clicks,
      views3s: acc.views3s + b.real.views3s,
      views100: acc.views100 + b.real.views100,
    }), { investment: 0, impressions: 0, clicks: 0, views3s: 0, views100: 0 });

    const totalPlanMetrics: BrandMetrics = {
      ...totalPlan,
      ...calcDerived(totalPlan.investment, totalPlan.impressions, totalPlan.clicks, totalPlan.views3s, totalPlan.views100),
    };

    const totalRealMetrics: BrandMetrics = {
      ...totalReal,
      ...calcDerived(totalReal.investment, totalReal.impressions, totalReal.clicks, totalReal.views3s, totalReal.views100),
    };

    // 6. Daily trend (filtered by selected brands and date)
    const dailyMap: Record<string, { spend: number; impressions: number; clicks: number }> = {};
    if (!isExplicitNone) {
      filteredAds.forEach(r => {
        if (!r.date) return;
        if (selectedSet) {
          const key = (r.brand || "").toUpperCase().trim();
          if (!selectedSet.has(key)) return;
        }
        const d = String(r.date);
        if (!dailyMap[d]) dailyMap[d] = { spend: 0, impressions: 0, clicks: 0 };
        dailyMap[d].spend += safe(r.spend);
        dailyMap[d].impressions += safe(r.impressions);
        dailyMap[d].clicks += safe(r.clicks);
      });
    }

    const dailyTrend: DailyRow[] = Object.entries(dailyMap)
      .map(([date, v]) => ({ date, spend: v.spend, impressions: v.impressions, clicks: v.clicks }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return {
      brands: filteredBrands.sort((a, b) => b.plan.investment - a.plan.investment),
      totals: {
        plan: totalPlanMetrics,
        real: totalRealMetrics,
        deliveryPct: {
          investment: deliveryPct(totalPlanMetrics.investment, totalRealMetrics.investment),
          impressions: deliveryPct(totalPlanMetrics.impressions, totalRealMetrics.impressions),
          clicks: deliveryPct(totalPlanMetrics.clicks, totalRealMetrics.clicks),
          views3s: deliveryPct(totalPlanMetrics.views3s, totalRealMetrics.views3s),
          views100: deliveryPct(totalPlanMetrics.views100, totalRealMetrics.views100),
          cpm: deliveryPct(totalPlanMetrics.cpm, totalRealMetrics.cpm),
        },
      },
      dailyTrend,
      availableBrands,
    };
  }, [planRows, adsRows, selectedBrands, dateFrom, dateTo]);

  return { data, loading, error };
}
