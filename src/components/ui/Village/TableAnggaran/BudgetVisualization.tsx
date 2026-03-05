"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { BudgetPeriod } from "@/utils/types/index";
import { Village } from "@prisma/client";

/* ======================== CONSTANTS ======================== */

const ROLE_THEMES: Record<
  string,
  { primary: string; dark: string; light: string; bg: string; accent: string }
> = {
  user: {
    primary: "#08B786",
    dark: "#065F46",
    light: "#D1FAE5",
    bg: "#0ABEAD",
    accent: "#09A88A",
  },
  admin: {
    primary: "#E27303",
    dark: "#9A3412",
    light: "#FFEDD5",
    bg: "#E27303",
    accent: "#C25A00",
  },
  auditor: {
    primary: "#0093DD",
    dark: "#1E40AF",
    light: "#DBEAFE",
    bg: "#0093DD",
    accent: "#006BA3",
  },
};

const ROLE_PIE_COLORS: Record<string, string[]> = {
  user: ["#B2DFDB", "#4DB6AC", "#00796B", "#004D40", "#80CBC4", "#26A69A"],
  admin: ["#FFE0B2", "#FFB74D", "#F57C00", "#E65100", "#FFCC80", "#FFA726"],
  auditor: ["#BBDEFB", "#64B5F6", "#1976D2", "#0D47A1", "#90CAF9", "#42A5F5"],
};

/* ======================== HELPERS ======================== */

const formatCurrencyFull = (value: number): string =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

const formatCurrencyCompact = (value: number): string => {
  if (value >= 1_000_000_000) return `Rp${(value / 1_000_000_000).toFixed(1)}M`;
  if (value >= 1_000_000) return `Rp${(value / 1_000_000).toFixed(1)}Jt`;
  if (value >= 1_000) return `Rp${(value / 1_000).toFixed(0)}Rb`;
  return `Rp${value}`;
};

/* ======================== TYPES ======================== */

interface PeriodSummary {
  id: string;
  year: number;
  semester: number;
  periodName: string;
  totalAnggaran: number;
  totalRealisasi: number;
}

/* ======================== MAIN COMPONENT ======================== */

export default function BudgetVisualization({
  role,
  village,
  budgetData,
  year,
}: {
  role: string;
  village: Village;
  budgetData: BudgetPeriod;
  year: number;
}) {
  const theme = ROLE_THEMES[role] || ROLE_THEMES.user;
  const PIE_COLORS = ROLE_PIE_COLORS[role] || ROLE_PIE_COLORS.user;

  // ---------- Fetch all periods for cross-year chart ----------
  const [allPeriods, setAllPeriods] = useState<PeriodSummary[]>([]);

  useEffect(() => {
    const fetchAllPeriods = async () => {
      try {
        const res = await fetch(`/api/villages/table/allPeriods?id=${village.id}`);
        if (res.ok) {
          const result = await res.json();
          setAllPeriods(result.data || []);
        }
      } catch (err) {
        console.error("Failed to fetch all periods:", err);
      }
    };
    fetchAllPeriods();
  }, [village.id]);

  const crossYearData = useMemo(() => {
    // Group by year and sum anggaran + realisasi
    const byYear = new Map<number, { anggaran: number; realisasi: number }>();
    for (const p of allPeriods) {
      const existing = byYear.get(p.year) || { anggaran: 0, realisasi: 0 };
      existing.anggaran += p.totalAnggaran;
      existing.realisasi += p.totalRealisasi;
      byYear.set(p.year, existing);
    }
    return Array.from(byYear.entries())
      .filter(([, v]) => v.anggaran > 0 || v.realisasi > 0)
      .sort(([a], [b]) => a - b)
      .map(([year, v]) => ({
        label: String(year),
        anggaran: v.anggaran,
        realisasi: v.realisasi,
      }));
  }, [allPeriods]);

  // ---------- Aggregate by main category ----------
  const categoryData = useMemo(() => {
    const cats = new Map<
      string,
      { name: string; code: string; anggaran: number; realisasi: number }
    >();
    budgetData.budgetItems.forEach((item) => {
      const code = item.mainCategory.code;
      const existing = cats.get(code);
      if (existing) {
        existing.anggaran += Number(item.budgetAmount);
        existing.realisasi += Number(item.realization);
      } else {
        cats.set(code, {
          name: item.mainCategory.name,
          code,
          anggaran: Number(item.budgetAmount),
          realisasi: Number(item.realization),
        });
      }
    });
    return Array.from(cats.values()).sort((a, b) => a.code.localeCompare(b.code));
  }, [budgetData]);



  // ---------- Summary stats ----------
  const totalAnggaran = categoryData.reduce((s, c) => s + c.anggaran, 0);
  const totalRealisasi = categoryData.reduce((s, c) => s + c.realisasi, 0);
  const selisih = totalAnggaran - totalRealisasi;
  const realisasiPct = totalAnggaran > 0 ? (totalRealisasi / totalAnggaran) * 100 : 0;
  const totalItems = budgetData.budgetItems.length;

  // ---------- Donut for overall realisasi ----------
  const donutData = [
    { name: "Realisasi", value: totalRealisasi },
    { name: "Sisa", value: Math.max(0, selisih) },
  ];

  // ---------- Pie for category composition ----------
  const categPieData = useMemo(
    () =>
      categoryData
        .filter((c) => c.anggaran > 0)
        .map((c) => ({ name: c.name, value: c.anggaran })),
    [categoryData],
  );

  // ---------- Line data per category (realisasi %) ----------
  const lineData = useMemo(
    () =>
      categoryData.map((c) => ({
        name: c.name.length > 10 ? c.name.substring(0, 10) + "…" : c.name,
        persen: c.anggaran > 0 ? +((c.realisasi / c.anggaran) * 100).toFixed(1) : 0,
      })),
    [categoryData],
  );

  // ---------- Sub-category breakdown per main category ----------
  const subCategoryBreakdown = useMemo(() => {
    const result: {
      mainCode: string;
      mainName: string;
      mainAnggaran: number;
      mainRealisasi: number;
      subs: { code: string; name: string; anggaran: number; realisasi: number }[];
    }[] = [];

    categoryData.forEach((cat) => {
      const items = budgetData.budgetItems.filter(
        (item) => item.mainCategory.code === cat.code
      );
      const subMap = new Map<string, { code: string; name: string; anggaran: number; realisasi: number }>();
      items.forEach((item) => {
        if (item.subCategory) {
          const key = item.subCategory.code;
          const existing = subMap.get(key);
          if (existing) {
            existing.anggaran += Number(item.budgetAmount);
            existing.realisasi += Number(item.realization);
          } else {
            subMap.set(key, {
              code: item.subCategory.code,
              name: item.subCategory.name,
              anggaran: Number(item.budgetAmount),
              realisasi: Number(item.realization),
            });
          }
        }
      });
      result.push({
        mainCode: cat.code,
        mainName: cat.name,
        mainAnggaran: cat.anggaran,
        mainRealisasi: cat.realisasi,
        subs: Array.from(subMap.values()).sort((a, b) => a.code.localeCompare(b.code)),
      });
    });
    return result;
  }, [categoryData, budgetData]);

  if (categoryData.length === 0) {
    return (
      <div className="text-gray-500 py-16 text-center">
        <p className="text-lg font-semibold">Belum ada data anggaran</p>
        <p className="text-sm mt-1">Data untuk periode ini belum tersedia.</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4 py-2 font-sans">
      {/* ========== TOP BANNER ========== */}
      <div
        className="rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-[240px_1fr_220px] gap-4"
        style={{ background: `linear-gradient(135deg, ${theme.bg}, ${theme.accent})` }}
      >
        {/* Left: Stat Stack */}
        <div className="flex flex-col justify-between gap-3">
          {/* Stat 1 */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-white text-xl font-extrabold leading-tight">
                {totalItems}
              </p>
              <p className="text-white/70 text-[10px] font-semibold uppercase tracking-wider">
                Item Anggaran
              </p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-white text-lg font-extrabold leading-tight">
                {formatCurrencyCompact(totalAnggaran)}
              </p>
              <p className="text-white/70 text-[10px] font-semibold uppercase tracking-wider">
                Total Anggaran | {year}
              </p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-white text-lg font-extrabold leading-tight">
                {formatCurrencyCompact(totalRealisasi)}
              </p>
              <p className="text-white/70 text-[10px] font-semibold uppercase tracking-wider">
                Total Realisasi | {year}
              </p>
            </div>
          </div>
        </div>

        {/* Center: 3 Category Donut Charts */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex flex-col">
          <p className="text-white text-center font-bold text-sm mb-1">
            Realisasi per Kategori
          </p>
          <p className="text-white/70 text-center text-[10px] uppercase tracking-wider mb-3">
            % Realisasi | {year}
          </p>
          <div className="flex-1 min-h-0 flex items-center justify-center">
            {categoryData.length > 0 ? (
              <div className="flex items-center justify-around w-full gap-2">
                {categoryData.map((c) => {
                  const pct = c.anggaran > 0 ? ((c.realisasi / c.anggaran) * 100) : 0;
                  const catDonut = [
                    { name: "Realisasi", value: c.realisasi },
                    { name: "Sisa", value: Math.max(0, c.anggaran - c.realisasi) },
                  ];
                  return (
                    <div key={c.code} className="flex flex-col items-center">
                      <div className="relative w-[100px] h-[100px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={catDonut}
                              cx="50%"
                              cy="50%"
                              innerRadius={30}
                              outerRadius={45}
                              dataKey="value"
                              startAngle={90}
                              endAngle={-270}
                              strokeWidth={0}
                            >
                              <Cell fill="white" />
                              <Cell fill="rgba(255,255,255,0.2)" />
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-white text-base font-extrabold">
                            {pct.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      <p className="text-white text-[10px] font-semibold mt-1 text-center leading-tight">{c.name}</p>
                      <p className="text-white/50 text-[9px] text-center">{formatCurrencyCompact(c.realisasi)} / {formatCurrencyCompact(c.anggaran)}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <p className="text-white/50 text-xs">Tidak ada data</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Donut */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center justify-center">
          <p className="text-white font-bold text-sm mb-0">
            {formatCurrencyCompact(Math.abs(selisih))}
          </p>
          <p className="text-white/70 text-[10px] uppercase tracking-wider mb-2">
            {selisih >= 0 ? "Sisa Anggaran" : "Over Budget"} | {year}
          </p>
          <div className="relative w-[140px] h-[140px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={62}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                  strokeWidth={0}
                >
                  <Cell fill="white" />
                  <Cell fill="rgba(255,255,255,0.2)" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-white text-xl font-extrabold">
                {realisasiPct.toFixed(0)}%
              </span>
              <span className="text-white/60 text-[9px] uppercase tracking-wider">
                Realisasi
              </span>
            </div>
          </div>
        </div>
      </div>



      {/* ========== BOTTOM SECTION ========== */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-4">
        {/* ---- Left: Komposisi Anggaran ---- */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex flex-col">
          <p className="text-gray-500 text-[10px] font-semibold uppercase tracking-wider mb-3">
            Komposisi Anggaran
          </p>
          <div className="flex-1 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={0}
                  outerRadius={80}
                  dataKey="value"
                  strokeWidth={2}
                  stroke="#fff"
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  label={({ cx, cy, midAngle, outerRadius: or, percent }: any) => {
                    const RADIAN = Math.PI / 180;
                    const radius = or + 14;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);
                    const pct = (percent * 100).toFixed(0);
                    if (percent < 0.04) return null;
                    return (
                      <text x={x} y={y} fill="#6B7280" textAnchor="middle" fontSize={10} fontWeight={600}>
                        {pct}%
                      </text>
                    );
                  }}
                  labelLine={false}
                >
                  {categPieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontSize: "11px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                  }}
                  formatter={(value: number) => [formatCurrencyFull(value), "Anggaran"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="mt-3 space-y-1.5">
            {categPieData.map((c, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  <span className="text-xs text-gray-600">{c.name}</span>
                </div>
                <span className="text-xs font-semibold text-gray-800">
                  {formatCurrencyCompact(c.value)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ---- Right: Sub-Category Breakdown Cards ---- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {subCategoryBreakdown.map((cat, catIdx) => {
            const mainPct = cat.mainAnggaran > 0 ? ((cat.mainRealisasi / cat.mainAnggaran) * 100) : 0;
            const catColor = PIE_COLORS[catIdx % PIE_COLORS.length];
            return (
              <div
                key={cat.mainCode}
                className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col"
              >
                {/* Card Header */}
                <div
                  className="px-4 py-3 flex items-center justify-between"
                  style={{ background: `linear-gradient(135deg, ${catColor}15, ${catColor}08)` }}
                >
                  <div>
                    <p className="text-gray-800 font-bold text-sm">{cat.mainName}</p>
                    <p className="text-gray-400 text-[10px] uppercase tracking-wider">Rincian Sub Kategori</p>
                  </div>
                  <div
                    className="px-3 py-1 rounded-full text-white text-xs font-bold"
                    style={{ backgroundColor: catColor }}
                  >
                    {mainPct.toFixed(1)}%
                  </div>
                </div>

                {/* Summary Row */}
                <div className="px-4 py-2 border-b border-gray-50 grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-[9px] text-gray-400 uppercase tracking-wider">Anggaran</p>
                    <p className="text-xs font-bold text-gray-800">{formatCurrencyCompact(cat.mainAnggaran)}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 uppercase tracking-wider">Realisasi</p>
                    <p className="text-xs font-bold" style={{ color: catColor }}>{formatCurrencyCompact(cat.mainRealisasi)}</p>
                  </div>
                </div>

                {/* Sub-category list */}
                <div className="px-4 py-3 flex-1 space-y-3">
                  {cat.subs.length > 0 ? cat.subs.map((sub) => {
                    const subPct = sub.anggaran > 0 ? ((sub.realisasi / sub.anggaran) * 100) : 0;
                    const barWidth = Math.min(subPct, 100);
                    return (
                      <div key={sub.code}>
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-[11px] text-gray-700 font-medium leading-tight flex-1 mr-2">
                            <span className="text-gray-400 text-[10px] font-mono mr-1">{sub.code}</span>
                            {sub.name}
                          </p>
                          <span
                            className="text-[10px] font-bold flex-shrink-0"
                            style={{ color: subPct >= 75 ? "#16A34A" : subPct >= 50 ? "#CA8A04" : catColor }}
                          >
                            {subPct.toFixed(1)}%
                          </span>
                        </div>
                        {/* Progress bar */}
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${barWidth}%`,
                              background: `linear-gradient(90deg, ${catColor}80, ${catColor})`,
                            }}
                          />
                        </div>
                        <div className="flex justify-between mt-0.5">
                          <span className="text-[9px] text-gray-400">{formatCurrencyCompact(sub.realisasi)}</span>
                          <span className="text-[9px] text-gray-400">{formatCurrencyCompact(sub.anggaran)}</span>
                        </div>
                      </div>
                    );
                  }) : (
                    <p className="text-gray-400 text-xs text-center py-4">Tidak ada sub kategori</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========== CROSS-YEAR COMPARISON (very bottom) ========== */}
      {crossYearData.length > 0 && (
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5">
          <p className="text-gray-800 font-bold text-base mb-1">
            Perbandingan Realisasi Semua Periode
          </p>
          <p className="text-gray-400 text-[10px] uppercase tracking-wider mb-4">
            Anggaran vs Realisasi per Tahun
          </p>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={crossYearData}
                margin={{ top: 20, right: 20, left: 20, bottom: 5 }}
                barGap={8}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 12, fill: "#6b7280", fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => formatCurrencyCompact(v)}
                  width={60}
                />
                <Tooltip
                  cursor={{ fill: "rgba(0,0,0,0.04)" }}
                  content={({ active, payload, label }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const anggaran = Number(payload[0]?.value ?? 0);
                    const realisasi = Number(payload[1]?.value ?? 0);
                    const pct = anggaran > 0 ? ((realisasi / anggaran) * 100).toFixed(1) : "0";
                    return (
                      <div className="bg-white rounded-xl shadow-lg px-4 py-3 text-sm min-w-[200px] border border-gray-100">
                        <p className="font-bold text-gray-800 mb-2 border-b border-gray-100 pb-1.5">{label}</p>
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: theme.primary, opacity: 0.4 }} />
                              <span className="text-gray-500 text-xs">Anggaran</span>
                            </span>
                            <span className="font-semibold text-gray-800 text-xs">{formatCurrencyFull(anggaran)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: theme.primary }} />
                              <span className="text-gray-500 text-xs">Realisasi</span>
                            </span>
                            <span className="font-semibold text-gray-800 text-xs">{formatCurrencyFull(realisasi)}</span>
                          </div>
                          <div className="flex justify-between items-center pt-1 border-t border-gray-100">
                            <span className="text-gray-500 text-xs">% Realisasi</span>
                            <span className="font-bold text-xs" style={{ color: Number(pct) >= 75 ? "#16A34A" : Number(pct) >= 50 ? "#CA8A04" : "#DC2626" }}>
                              {pct}%
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                <Bar dataKey="anggaran" fill={theme.primary} fillOpacity={0.3} radius={[6, 6, 0, 0]} barSize={32} name="Anggaran"
                  label={{ position: "top", fontSize: 10, fill: "#6b7280", fontWeight: 600, formatter: (v: any) => { const n = Number(v); return n > 0 ? formatCurrencyCompact(n) : ''; } }}
                />
                <Bar dataKey="realisasi" fill={theme.primary} radius={[6, 6, 0, 0]} barSize={32} name="Realisasi"
                  label={{ position: "top", fontSize: 10, fill: theme.primary, fontWeight: 600, formatter: (v: any) => { const n = Number(v); return n > 0 ? formatCurrencyCompact(n) : ''; } }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: theme.primary, opacity: 0.3 }} />
              <span className="text-gray-500 text-xs font-medium">Anggaran</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: theme.primary }} />
              <span className="text-gray-500 text-xs font-medium">Realisasi</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
