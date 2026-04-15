import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, LabelList, LineChart, Line, Legend, ReferenceLine,
} from "recharts";
import { ChevronDown, Check, Loader2, ArrowUpDown, ArrowUp, ArrowDown, CalendarIcon, Download } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import PageHeader from "@/components/PageHeader";
import { useCobranding, type BrandRow } from "@/hooks/useCobranding";
import { useLanguage } from "@/data/LanguageContext";

/* ── Formatting helpers (Brazilian) ── */
function fmtBRL(val: number): string {
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtN(val: number): string {
  return Math.round(val).toLocaleString("pt-BR");
}
function fmtPct(val: number, decimals = 1): string {
  return val.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + "%";
}
function fmtCPM(val: number): string {
  return "R$ " + val.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ── Delivery badge colors ── */
const deliveryColor = (pct: number, inverted = false) => {
  if (inverted) {
    // For CPM: lower is better
    if (pct <= 100) return "bg-emerald-100 text-emerald-700";
    if (pct <= 130) return "bg-amber-100 text-amber-700";
    return "bg-red-100 text-red-700";
  }
  if (pct >= 90) return "bg-emerald-100 text-emerald-700";
  if (pct >= 70) return "bg-amber-100 text-amber-700";
  return "bg-red-100 text-red-700";
};

const DeliveryBadge = ({ pct, inverted = false }: { pct: number; inverted?: boolean }) => {
  if (pct === 0) return <span className="text-[11px] text-muted-foreground">—</span>;
  return (
    <span className={`inline-flex px-1.5 py-0.5 rounded text-[11px] font-semibold ${deliveryColor(pct, inverted)}`}>
      {fmtPct(pct, 1)}
    </span>
  );
};

/* ── Bar color for delivery chart ── */
const deliveryBarColor = (pct: number) => {
  if (pct >= 90) return "#10b981";
  if (pct >= 70) return "#f59e0b";
  return "#ef4444";
};

/* ── Multi-select dropdown ──
 * State convention:
 *   selected = []                → "All" selected (default)
 *   selected = ["__none__"]      → Explicitly nothing selected
 *   selected = ["BRAND_A", ...]  → Specific brands selected
 */
const NONE_SENTINEL = "__none__";
const MultiSelectDropdown = ({ label, options, selected, onChange, allLabel }: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (vals: string[]) => void;
  allLabel: string;
}) => {
  const [open, setOpen] = useState(false);
  const isNone = selected.length === 1 && selected[0] === NONE_SENTINEL;
  const allSelected = !isNone && (selected.length === 0 || selected.length === options.length);
  const realSelected = isNone ? [] : selected;
  const displayText = isNone
    ? "None"
    : allSelected
      ? allLabel
      : realSelected.length === 1
        ? realSelected[0]
        : `${realSelected.length} selected`;

  const toggle = (v: string) => {
    // Coming from "None" → start fresh with just this brand
    if (isNone) { onChange([v]); return; }
    // Coming from "All" → narrow to all brands EXCEPT the clicked one
    if (allSelected && selected.length === 0) {
      onChange(options.filter(o => o !== v));
      return;
    }
    if (realSelected.includes(v)) {
      const next = realSelected.filter(s => s !== v);
      // Last brand removed → become "None" (explicit)
      onChange(next.length === 0 ? [NONE_SENTINEL] : next);
    } else {
      const next = [...realSelected, v];
      // All selected → normalize to "All" (empty array)
      onChange(next.length === options.length ? [] : next);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium bg-card border border-border hover:border-primary/50 transition-colors text-foreground"
      >
        <span className="text-muted-foreground mr-0.5">{label}:</span>
        <span className="max-w-[200px] truncate">{displayText}</span>
        <ChevronDown className="w-3 h-3 text-muted-foreground" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-1 left-0 z-50 bg-card border border-border rounded-lg shadow-xl py-1 min-w-[220px] max-h-[320px] overflow-y-auto">
            <div className="flex items-center border-b border-border/60">
              <button
                onClick={() => onChange([])}
                className={`flex-1 text-left px-3 py-1.5 text-[12px] flex items-center gap-2 hover:bg-muted/50 transition-colors ${allSelected ? "text-primary font-semibold" : "text-muted-foreground"}`}
              >
                <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${allSelected ? "bg-primary border-primary" : "border-border"}`}>
                  {allSelected && <Check className="w-2.5 h-2.5 text-primary-foreground" />}
                </div>
                {allLabel}
              </button>
              <button
                onClick={() => onChange(["__none__"])}
                className="px-3 py-1.5 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors uppercase tracking-wide border-l border-border/60"
                title="Unselect all"
              >
                Clear
              </button>
            </div>
            {options.map(opt => {
              // Treat "all selected" (selected.length === 0) as visually all-checked
              const isSel = allSelected || realSelected.includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => toggle(opt)}
                  className={`w-full text-left px-3 py-1.5 text-[12px] flex items-center gap-2 hover:bg-muted/50 transition-colors ${isSel ? "text-primary font-semibold" : "text-foreground"}`}
                >
                  <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${isSel ? "bg-primary border-primary" : "border-border"}`}>
                    {isSel && <Check className="w-2.5 h-2.5 text-primary-foreground" />}
                  </div>
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

/* ── Sortable header helper ── */
const SortHeader = ({ label, sortKey, currentKey, dir, onSort }: {
  label: string; sortKey: string; currentKey: string; dir: "asc" | "desc"; onSort: (k: string) => void;
}) => {
  const active = currentKey === sortKey;
  return (
    <th
      className="px-2 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wide cursor-pointer hover:text-foreground select-none whitespace-nowrap"
      onClick={() => onSort(sortKey)}
    >
      <span className="inline-flex items-center gap-0.5">
        {label}
        {active ? (dir === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />) : <ArrowUpDown className="w-2.5 h-2.5 opacity-40" />}
      </span>
    </th>
  );
};

/* ── Main Component ── */
const CoBranding = () => {
  const { t } = useLanguage();
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined);
  const { data: d, loading, error } = useCobranding(selectedBrands, dateFrom, dateTo);

  // Format yyyy-mm-dd → dd/mm/yyyy
  const fmtDate = (s: string | null) => {
    if (!s) return "—";
    const [y, m, day] = s.split("-");
    return `${day}/${m}/${y}`;
  };

  // Export table to CSV
  const exportCSV = () => {
    const headers = ["Brand", "Start Date", "End Date", "Invest Plan", "Invest Real", "Invest %Del", "Impr Plan", "Impr Real", "Impr %Del", "CPM Plan", "CPM Real", "Clicks Plan", "Clicks Real", "Views 3s Plan", "Views 3s Real"];
    const rows = sortedBrands.map(b => [
      b.brandDisplay,
      fmtDate(b.startDate), fmtDate(b.endDate),
      b.plan.investment.toFixed(2), b.real.investment.toFixed(2), b.deliveryPct.investment.toFixed(1) + "%",
      Math.round(b.plan.impressions), Math.round(b.real.impressions), b.deliveryPct.impressions.toFixed(1) + "%",
      b.plan.cpm.toFixed(2), b.real.cpm.toFixed(2),
      Math.round(b.plan.clicks), Math.round(b.real.clicks),
      Math.round(b.plan.views3s), Math.round(b.real.views3s),
    ]);
    // Add totals row
    const { totals } = d;
    rows.push([
      "TOTAL", "", "",
      totals.plan.investment.toFixed(2), totals.real.investment.toFixed(2), totals.deliveryPct.investment.toFixed(1) + "%",
      Math.round(totals.plan.impressions).toString(), Math.round(totals.real.impressions).toString(), totals.deliveryPct.impressions.toFixed(1) + "%",
      totals.plan.cpm.toFixed(2), totals.real.cpm.toFixed(2),
      Math.round(totals.plan.clicks).toString(), Math.round(totals.real.clicks).toString(),
      Math.round(totals.plan.views3s).toString(), Math.round(totals.real.views3s).toString(),
    ]);
    const csv = [headers.join(";"), ...rows.map(r => r.join(";"))].join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `co-branding-plan-vs-real${selectedBrands.length === 1 ? `-${selectedBrands[0]}` : ""}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Bar chart metric selector
  const [barMetric, setBarMetric] = useState<"investment" | "impressions" | "cpm">("investment");

  // Table sort
  const [sortKey, setSortKey] = useState<string>("plan_investment");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  // Sorted table data
  const sortedBrands = useMemo(() => {
    const getValue = (b: BrandRow, key: string): number | string => {
      if (key === "startDate") return b.startDate ?? "";
      if (key === "endDate") return b.endDate ?? "";
      const [side, metric] = key.split("_");
      if (side === "plan") return (b.plan as any)[metric] ?? 0;
      if (side === "real") return (b.real as any)[metric] ?? 0;
      if (side === "del") return (b.deliveryPct as any)[metric] ?? 0;
      return 0;
    };
    return [...d.brands].sort((a, b) => {
      const av = getValue(a, sortKey);
      const bv = getValue(b, sortKey);
      if (typeof av === "string" || typeof bv === "string") {
        return sortDir === "asc" ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
      }
      return sortDir === "asc" ? av - bv : bv - av;
    });
  }, [d.brands, sortKey, sortDir]);

  // Bar chart data
  const barData = useMemo(() => {
    return d.brands.map(b => ({
      name: b.brandDisplay,
      plan: barMetric === "cpm" ? b.plan.cpm : barMetric === "impressions" ? b.plan.impressions : b.plan.investment,
      real: barMetric === "cpm" ? b.real.cpm : barMetric === "impressions" ? b.real.impressions : b.real.investment,
    }));
  }, [d.brands, barMetric]);

  // Delivery chart data (horizontal bars)
  const deliveryData = useMemo(() => {
    return [...d.brands]
      .map(b => ({ name: b.brandDisplay, delivery: b.deliveryPct.impressions }))
      .sort((a, b) => b.delivery - a.delivery);
  }, [d.brands]);

  // Daily trend data
  const trendData = useMemo(() => {
    return d.dailyTrend.map(r => ({
      date: new Date(r.date + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }),
      spend: r.spend,
      impressions: r.impressions,
    }));
  }, [d.dailyTrend]);

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <PageHeader title="Co-Branding" />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 space-y-6">
        <PageHeader title="Co-Branding" />
        <div className="bg-destructive/10 text-destructive p-4 rounded-lg text-sm">{error}</div>
      </div>
    );
  }

  const { totals } = d;

  return (
    <div className="p-6 space-y-6">
      <PageHeader title="Co-Branding" />

      {/* ── Filters ── */}
      <div className="flex items-center gap-3 flex-wrap">
        <MultiSelectDropdown
          label={t("ui.brand")}
          options={d.availableBrands}
          selected={selectedBrands}
          onChange={setSelectedBrands}
          allLabel={t("ui.all_brands")}
        />
        <div className="flex items-center gap-1.5">
          <CalendarIcon className="w-3.5 h-3.5 text-muted-foreground" />
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className={cn("h-7 px-2.5 text-[11px] font-medium gap-1.5", !dateFrom && "text-muted-foreground")}>
                {dateFrom ? format(dateFrom, "dd/MM/yyyy") : "From"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus className="p-3 pointer-events-auto" />
            </PopoverContent>
          </Popover>
          <span className="text-[10px] text-muted-foreground">–</span>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className={cn("h-7 px-2.5 text-[11px] font-medium gap-1.5", !dateTo && "text-muted-foreground")}>
                {dateTo ? format(dateTo, "dd/MM/yyyy") : "To"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus className="p-3 pointer-events-auto" />
            </PopoverContent>
          </Popover>
          {(dateFrom || dateTo) && (
            <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] text-muted-foreground" onClick={() => { setDateFrom(undefined); setDateTo(undefined); }}>
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Investment */}
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <div className="text-[11px] font-medium text-muted-foreground mb-3 uppercase tracking-wide">{t("ui.investment")}</div>
          <div className="text-[10px] text-muted-foreground mb-0.5">Plan: {fmtBRL(totals.plan.investment)}</div>
          <div className="text-xl font-bold text-foreground">{fmtBRL(totals.real.investment)}</div>
          <div className="mt-2"><DeliveryBadge pct={totals.deliveryPct.investment} /></div>
        </div>
        {/* Impressions */}
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <div className="text-[11px] font-medium text-muted-foreground mb-3 uppercase tracking-wide">{t("ui.impressions")}</div>
          <div className="text-[10px] text-muted-foreground mb-0.5">Plan: {fmtN(totals.plan.impressions)}</div>
          <div className="text-xl font-bold text-foreground">{fmtN(totals.real.impressions)}</div>
          <div className="mt-2"><DeliveryBadge pct={totals.deliveryPct.impressions} /></div>
        </div>
        {/* CPM */}
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <div className="text-[11px] font-medium text-muted-foreground mb-3 uppercase tracking-wide">CPM</div>
          <div className="text-[10px] text-muted-foreground mb-0.5">Plan: {fmtCPM(totals.plan.cpm)}</div>
          <div className="text-xl font-bold text-foreground">{fmtCPM(totals.real.cpm)}</div>
          <div className="mt-2"><DeliveryBadge pct={totals.deliveryPct.cpm} inverted /></div>
        </div>
        {/* Clicks */}
        <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
          <div className="text-[11px] font-medium text-muted-foreground mb-3 uppercase tracking-wide">{t("ui.clicks")}</div>
          <div className="text-[10px] text-muted-foreground mb-0.5">Plan: {fmtN(totals.plan.clicks)}</div>
          <div className="text-xl font-bold text-foreground">{fmtN(totals.real.clicks)}</div>
          <div className="mt-2"><DeliveryBadge pct={totals.deliveryPct.clicks} /></div>
        </div>
      </div>

      {/* ── Table Plan vs Real by Brand ── */}
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-foreground">{t("cb.plan_vs_real")}</h3>
          <Button variant="outline" size="sm" className="h-7 px-3 text-[11px] gap-1.5" onClick={exportCSV}>
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">{t("ui.brand")}</th>
                <SortHeader label={t("cb.start_date")} sortKey="startDate" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.end_date")} sortKey="endDate" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.invest_plan")} sortKey="plan_investment" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.invest_real")} sortKey="real_investment" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.pct_del")} sortKey="del_investment" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.impr_plan")} sortKey="plan_impressions" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.impr_real")} sortKey="real_impressions" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.pct_del")} sortKey="del_impressions" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.cpm_plan")} sortKey="plan_cpm" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.cpm_real")} sortKey="real_cpm" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.clicks_plan")} sortKey="plan_clicks" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.clicks_real")} sortKey="real_clicks" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.views3s_plan")} sortKey="plan_views3s" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortHeader label={t("cb.views3s_real")} sortKey="real_views3s" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
              </tr>
            </thead>
            <tbody>
              {sortedBrands.map((b, i) => (
                <tr key={b.brand} className={`border-b border-border/50 ${i % 2 === 0 ? "" : "bg-muted/10"} hover:bg-muted/20 transition-colors`}>
                  <td className="px-3 py-2.5 font-medium text-foreground whitespace-nowrap">{b.brandDisplay}</td>
                  <td className="px-2 py-2.5 text-center text-muted-foreground whitespace-nowrap">{fmtDate(b.startDate)}</td>
                  <td className="px-2 py-2.5 text-center text-muted-foreground whitespace-nowrap">{fmtDate(b.endDate)}</td>
                  <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtBRL(b.plan.investment)}</td>
                  <td className="px-2 py-2.5 text-right font-medium">{fmtBRL(b.real.investment)}</td>
                  <td className="px-2 py-2.5 text-center"><DeliveryBadge pct={b.deliveryPct.investment} /></td>
                  <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtN(b.plan.impressions)}</td>
                  <td className="px-2 py-2.5 text-right font-medium">{fmtN(b.real.impressions)}</td>
                  <td className="px-2 py-2.5 text-center"><DeliveryBadge pct={b.deliveryPct.impressions} /></td>
                  <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtCPM(b.plan.cpm)}</td>
                  <td className="px-2 py-2.5 text-right font-medium">{fmtCPM(b.real.cpm)}</td>
                  <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtN(b.plan.clicks)}</td>
                  <td className="px-2 py-2.5 text-right font-medium">{fmtN(b.real.clicks)}</td>
                  <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtN(b.plan.views3s)}</td>
                  <td className="px-2 py-2.5 text-right font-medium">{fmtN(b.real.views3s)}</td>
                </tr>
              ))}
              {/* Total row */}
              <tr className="border-t-2 border-border bg-muted/30 font-bold">
                <td className="px-3 py-2.5 text-foreground">{t("ui.total")}</td>
                <td className="px-2 py-2.5 text-center text-muted-foreground">—</td>
                <td className="px-2 py-2.5 text-center text-muted-foreground">—</td>
                <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtBRL(totals.plan.investment)}</td>
                <td className="px-2 py-2.5 text-right">{fmtBRL(totals.real.investment)}</td>
                <td className="px-2 py-2.5 text-center"><DeliveryBadge pct={totals.deliveryPct.investment} /></td>
                <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtN(totals.plan.impressions)}</td>
                <td className="px-2 py-2.5 text-right">{fmtN(totals.real.impressions)}</td>
                <td className="px-2 py-2.5 text-center"><DeliveryBadge pct={totals.deliveryPct.impressions} /></td>
                <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtCPM(totals.plan.cpm)}</td>
                <td className="px-2 py-2.5 text-right">{fmtCPM(totals.real.cpm)}</td>
                <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtN(totals.plan.clicks)}</td>
                <td className="px-2 py-2.5 text-right">{fmtN(totals.real.clicks)}</td>
                <td className="px-2 py-2.5 text-right text-muted-foreground">{fmtN(totals.plan.views3s)}</td>
                <td className="px-2 py-2.5 text-right">{fmtN(totals.real.views3s)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Bar Chart: Plan vs Real by Brand ── */}
      <div className="bg-card rounded-xl shadow-sm border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[14px] font-semibold text-foreground">{t("cb.plan_vs_real")}</h3>
          <div className="flex rounded-lg border border-border overflow-hidden">
            {([
              { key: "investment", label: t("ui.investment") },
              { key: "impressions", label: t("ui.impressions") },
              { key: "cpm", label: "CPM" },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setBarMetric(key)}
                className={`px-3 py-1 text-[11px] font-medium transition-colors ${barMetric === key ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted/50"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={Math.max(350, d.brands.length * 40)}>
          <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 40, left: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" tickFormatter={v => barMetric === "impressions" ? fmtN(v) : fmtBRL(v)} tick={{ fontSize: 10 }} />
            <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 10 }} />
            <Tooltip
              formatter={(val: number) => barMetric === "impressions" ? fmtN(val) : fmtBRL(val)}
              labelStyle={{ fontWeight: 600 }}
              contentStyle={{ fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="plan" name={t("ui.plan")} fill="#94a3b8" barSize={14} radius={[0, 4, 4, 0]} />
            <Bar dataKey="real" name={t("ui.real")} fill="#1CE37C" barSize={14} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Daily Trend ── */}
      <div className="bg-card rounded-xl shadow-sm border border-border p-5">
        <h3 className="text-[14px] font-semibold text-foreground mb-4">{t("cb.daily_trend")}</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData} margin={{ top: 5, right: 20, left: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis yAxisId="left" tickFormatter={v => fmtBRL(v)} tick={{ fontSize: 10 }} />
            <YAxis yAxisId="right" orientation="right" tickFormatter={v => fmtN(v)} tick={{ fontSize: 10 }} />
            <Tooltip
              formatter={(val: number, name: string) =>
                name === "spend" ? fmtBRL(val) : fmtN(val)
              }
              labelStyle={{ fontWeight: 600 }}
              contentStyle={{ fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line yAxisId="left" type="monotone" dataKey="spend" name={t("ui.spend")} stroke="#1CE37C" strokeWidth={2} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="impressions" name={t("ui.impressions")} stroke="#1877F2" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ── Delivery % by Brand (Horizontal bars) ── */}
      <div className="bg-card rounded-xl shadow-sm border border-border p-5">
        <h3 className="text-[14px] font-semibold text-foreground mb-4">{t("cb.delivery_by_brand")}</h3>
        <ResponsiveContainer width="100%" height={Math.max(300, deliveryData.length * 36)}>
          <BarChart data={deliveryData} layout="vertical" margin={{ top: 5, right: 40, left: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" domain={[0, "auto"]} tickFormatter={v => `${v}%`} tick={{ fontSize: 10 }} />
            <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 10 }} />
            <Tooltip formatter={(val: number) => fmtPct(val)} contentStyle={{ fontSize: 12 }} />
            <ReferenceLine x={100} stroke="#64748b" strokeDasharray="3 3" strokeWidth={2} label={{ value: t("cb.target_100"), position: "top", fill: "#64748b", fontSize: 10 }} />
            <Bar dataKey="delivery" barSize={18} radius={[0, 4, 4, 0]}>
              {deliveryData.map((entry, idx) => (
                <Cell key={idx} fill={deliveryBarColor(entry.delivery)} />
              ))}
              <LabelList dataKey="delivery" position="right" formatter={(v: number) => fmtPct(v)} style={{ fontSize: 10, fontWeight: 600 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CoBranding;
