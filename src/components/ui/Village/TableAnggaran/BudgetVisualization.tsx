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

const PIE_COLORS = ["#B2DFDB", "#4DB6AC", "#00796B", "#004D40", "#80CBC4", "#26A69A"];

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
  month: number | null;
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

  const crossYearData = useMemo(
    () =>
      allPeriods
        .filter((p) => p.totalAnggaran > 0 || p.totalRealisasi > 0)
        .map((p) => {
          // Use periodName as the label since it's what admins enter
          // Fall back to year + semester type
          let label = p.periodName || `${p.year}`;
          // If periodName doesn't already include the year, prepend it
          if (p.periodName && !p.periodName.includes(String(p.year))) {
            label = `${p.periodName} ${p.year}`;
          }
          return {
            label,
            anggaran: p.totalAnggaran,
            realisasi: p.totalRealisasi,
          };
        }),
    [allPeriods],
  );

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

        {/* Center: Cross-Year Comparison Bar Chart */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex flex-col">
          <p className="text-white text-center font-bold text-sm mb-1">
            Perbandingan Realisasi Semua Periode
          </p>
          <p className="text-white/70 text-center text-[10px] uppercase tracking-wider mb-2">
            Anggaran vs Realisasi per Tahun & Semester
          </p>
          <div className="flex-1 min-h-0">
            {crossYearData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={crossYearData}
                  margin={{ top: 20, right: 10, left: 10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.15)" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 9, fill: "rgba(255,255,255,0.8)" }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    angle={-20}
                    textAnchor="end"
                    height={40}
                  />
                  <YAxis
                    tick={{ fontSize: 9, fill: "rgba(255,255,255,0.6)" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => formatCurrencyCompact(v)}
                    width={55}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.08)" }}
                    content={({ active, payload, label }) => {
                      if (!active || !payload || payload.length === 0) return null;
                      const anggaran = Number(payload[0]?.value ?? 0);
                      const realisasi = Number(payload[1]?.value ?? 0);
                      const pct = anggaran > 0 ? ((realisasi / anggaran) * 100).toFixed(1) : "0";
                      return (
                        <div className="bg-white rounded-xl shadow-lg px-4 py-3 text-sm min-w-[200px]">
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
                  <Bar
                    dataKey="anggaran"
                    fill="rgba(255,255,255,0.35)"
                    radius={[3, 3, 0, 0]}
                    barSize={16}
                    name="Anggaran"
                    label={{ position: "top", fontSize: 8, fill: "rgba(255,255,255,0.7)", formatter: (v: any) => { const n = Number(v); return n > 0 ? formatCurrencyCompact(n) : ''; } }}
                  />
                  <Bar
                    dataKey="realisasi"
                    fill="white"
                    radius={[3, 3, 0, 0]}
                    barSize={16}
                    name="Realisasi"
                    label={{ position: "top", fontSize: 8, fill: "white", formatter: (v: any) => { const n = Number(v); return n > 0 ? formatCurrencyCompact(n) : ''; } }}
                  />
                  </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-white/50 text-xs">Memuat data...</p>
              </div>
            )}
          </div>
          {/* Legend */}
          <div className="flex justify-center gap-4 mt-2">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-white/35" />
              <span className="text-white/70 text-[10px]">Anggaran</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-white" />
              <span className="text-white/70 text-[10px]">Realisasi</span>
            </div>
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
            {/* Center label */}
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* ---- Column 1: Realisasi Pct + Mini Bar ---- */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex flex-col gap-4">
          {/* Big % */}
          <div>
            <p className="text-gray-500 text-[10px] font-semibold uppercase tracking-wider mb-2">
              Persentase Realisasi
            </p>
            <div className="flex items-center gap-3">
              <span
                className="text-3xl font-extrabold px-4 py-1 rounded-full text-white"
                style={{ backgroundColor: theme.primary }}
              >
                {realisasiPct.toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Target vs Actual */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider">
                Sisa Anggaran
              </p>
              <p className="text-gray-800 text-sm font-bold">
                {formatCurrencyCompact(Math.abs(selisih))}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider">
                Jumlah Kategori
              </p>
              <p className="text-gray-800 text-sm font-bold">
                {categoryData.length} Kategori
              </p>
            </div>
          </div>

          {/* Small bar chart: realisasi per category */}
          <div>
            <p className="text-gray-500 text-[10px] font-semibold uppercase tracking-wider mb-2">
              Realisasi per Kategori
            </p>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart
                data={categoryData.map((c) => ({
                  name: c.name.length > 8 ? c.name.substring(0, 8) + "…" : c.name,
                  realisasi: c.realisasi,
                }))}
                margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
              >
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 9, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontSize: "11px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                  }}
                  formatter={(value: any) => [formatCurrencyFull(Number(value)), "Realisasi"]}
                />
                <Bar
                  dataKey="realisasi"
                  fill={theme.primary}
                  radius={[3, 3, 0, 0]}
                  barSize={28}
                  fillOpacity={0.85}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ---- Column 2: Pie Chart Komposisi ---- */}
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

        {/* ---- Column 3: KPI Cards + Line Chart ---- */}
        <div className="flex flex-col gap-4">
          {categoryData.map((cat, idx) => {
            const pct = cat.anggaran > 0 ? (cat.realisasi / cat.anggaran) * 100 : 0;
            const diff = cat.anggaran - cat.realisasi;

            // Generate fake-ish sparkline data from sub-items
            const sparkline = budgetData.budgetItems
              .filter((item) => item.mainCategory.code === cat.code)
              .sort((a, b) => a.orderNumber - b.orderNumber)
              .map((item, i) => ({
                idx: i,
                val: Number(item.realization),
              }));

            return (
              <div
                key={cat.code}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 flex items-stretch gap-3"
              >
                {/* Left: KPI */}
                <div className="flex-shrink-0 flex flex-col justify-center min-w-[120px]">
                  <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider">
                    {cat.name}
                  </p>
                  <div
                    className="mt-1 px-3 py-1 rounded-lg inline-block w-fit text-white font-bold text-sm"
                    style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                  >
                    {pct.toFixed(1)}%
                  </div>
                  <p className="text-gray-400 text-[10px] mt-1">
                    Selisih: {formatCurrencyCompact(Math.abs(diff))}
                  </p>
                </div>

                {/* Right: Sparkline */}
                <div className="flex-1 min-w-0">
                  <ResponsiveContainer width="100%" height={80}>
                    {sparkline.length > 1 ? (
                      <LineChart data={sparkline} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <Tooltip
                          contentStyle={{
                            background: "white",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "10px",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                          }}
                          formatter={(value: number) => [formatCurrencyFull(value), "Realisasi"]}
                          labelFormatter={() => ""}
                        />
                        <Line
                          type="monotone"
                          dataKey="val"
                          stroke={PIE_COLORS[idx % PIE_COLORS.length]}
                          strokeWidth={2}
                          dot={{ r: 3, fill: PIE_COLORS[idx % PIE_COLORS.length] }}
                          activeDot={{ r: 5 }}
                        />
                      </LineChart>
                    ) : (
                      <BarChart data={sparkline} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <Bar
                          dataKey="val"
                          fill={PIE_COLORS[idx % PIE_COLORS.length]}
                          radius={[3, 3, 0, 0]}
                          barSize={24}
                        />
                        <Tooltip
                          contentStyle={{
                            background: "white",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "10px",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                          }}
                          formatter={(value: number) => [formatCurrencyFull(value), "Realisasi"]}
                        />
                      </BarChart>
                    )}
                  </ResponsiveContainer>
                  {/* Mini labels */}
                  <div className="flex justify-between px-1">
                    <span className="text-[9px] text-gray-400">
                      {formatCurrencyCompact(cat.realisasi)}
                    </span>
                    <span className="text-[9px] text-gray-400">
                      {formatCurrencyCompact(cat.anggaran)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Trend % */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4">
            <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-2">
              Tren Realisasi (%)
            </p>
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={lineData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 9, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "10px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  }}
                  formatter={(value: number) => [`${value}%`, "Realisasi"]}
                />
                <Line
                  type="monotone"
                  dataKey="persen"
                  stroke={theme.primary}
                  strokeWidth={2}
                  dot={{ r: 4, fill: theme.primary, strokeWidth: 2, stroke: "white" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
