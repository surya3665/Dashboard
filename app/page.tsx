"use client";

import {
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
} from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Boxes,
  DollarSign,
  Package,
  RefreshCw,
  ShoppingCart,
  TrendingUp,
  Truck,
  Wallet,
} from "lucide-react";

type Status = "green" | "amber" | "red";
type TrendDirection = "up" | "down";
type ChartDatum = Record<string, string | number>;

type TopMetric = {
  key: string;
  label: string;
  value: string;
  target: string;
  delta: string;
  trend: TrendDirection;
  status: Status;
  hint: string;
  icon: LucideIcon;
};

type ChartLine = {
  key: string;
  color: string;
  label: string;
};

type SelectOption = {
  label: string;
  value: string;
};

const topMetrics: TopMetric[] = [
  {
    key: "netRevenue",
    label: "Net Revenue",
    value: "₹1.84Cr",
    target: "₹2.00Cr",
    delta: "+12.4%",
    trend: "up",
    status: "green",
    hint: "After discounts, cancellations and returns",
    icon: DollarSign,
  },
  {
    key: "grossMargin",
    label: "Gross Margin",
    value: "44.1%",
    target: "> 42%",
    delta: "+1.8 pts",
    trend: "up",
    status: "green",
    hint: "Healthy retailer / importer profile",
    icon: Wallet,
  },
  {
    key: "contribution",
    label: "Contribution Margin",
    value: "11.8%",
    target: "> 10%",
    delta: "+0.6 pts",
    trend: "up",
    status: "green",
    hint: "Best short-form profitability read",
    icon: TrendingUp,
  },
  {
    key: "ebitda",
    label: "EBITDA Margin",
    value: "4.2%",
    target: "> 5%",
    delta: "-0.4 pts",
    trend: "down",
    status: "amber",
    hint: "Positive but still needs operating leverage",
    icon: RefreshCw,
  },
  {
    key: "runway",
    label: "Cash Runway",
    value: "13.5 mo",
    target: "> 12 mo",
    delta: "+0.8 mo",
    trend: "up",
    status: "green",
    hint: "Survival and flexibility metric",
    icon: AlertTriangle,
  },
];

const trendData = [
  { month: "Oct", revenue: 124, contribution: 8.1, gross: 41.2, cvr: 2.4, aov: 1820 },
  { month: "Nov", revenue: 132, contribution: 8.8, gross: 41.9, cvr: 2.5, aov: 1880 },
  { month: "Dec", revenue: 158, contribution: 9.4, gross: 42.4, cvr: 2.7, aov: 1940 },
  { month: "Jan", revenue: 149, contribution: 10.2, gross: 43.1, cvr: 2.9, aov: 1985 },
  { month: "Feb", revenue: 167, contribution: 10.9, gross: 43.6, cvr: 3.0, aov: 2010 },
  { month: "Mar", revenue: 184, contribution: 11.8, gross: 44.1, cvr: 3.2, aov: 2090 },
];

const channelData = [
  { channel: "Meta", spend: 18, revenue: 56, roas: 3.1, cac: 920, ltvcac: 2.8, status: "amber" as const },
  { channel: "Google", spend: 12, revenue: 49, roas: 4.1, cac: 760, ltvcac: 3.5, status: "green" as const },
  { channel: "Influencers", spend: 7, revenue: 24, roas: 3.4, cac: 680, ltvcac: 4.0, status: "green" as const },
  { channel: "CRM", spend: 2, revenue: 19, roas: 9.5, cac: 210, ltvcac: 8.6, status: "green" as const },
  { channel: "Organic", spend: 3, revenue: 22, roas: 7.3, cac: 340, ltvcac: 6.1, status: "green" as const },
];

const cohortData = [
  { cohort: "Jan New Customers", d30: 18, d60: 27, d90: 33, status: "amber" as const },
  { cohort: "Feb New Customers", d30: 21, d60: 30, d90: 36, status: "green" as const },
  { cohort: "Mar New Customers", d30: 24, d60: 31, d90: 38, status: "green" as const },
];

const inventoryData = [
  { sku: "Beauty of Joseon Sunscreen", gp: "₹8.4L", sellThrough: 86, days: 29, stock: 97, status: "green" as const },
  { sku: "COSRX Snail Mucin", gp: "₹7.2L", sellThrough: 82, days: 34, stock: 94, status: "green" as const },
  { sku: "Anua Toner", gp: "₹4.1L", sellThrough: 61, days: 72, stock: 88, status: "amber" as const },
  { sku: "Laneige Lip Mask", gp: "₹3.5L", sellThrough: 58, days: 93, stock: 77, status: "red" as const },
  { sku: "Round Lab Cleanser", gp: "₹2.7L", sellThrough: 73, days: 49, stock: 92, status: "green" as const },
];

const alertRows = [
  { metric: "Cart Abandonment", value: "71.2%", threshold: "< 70%", owner: "CRO", severity: "amber" as const },
  { metric: "EBITDA Margin", value: "4.2%", threshold: "> 5%", owner: "Founder / Finance", severity: "amber" as const },
  { metric: "Laneige Lip Mask Days", value: "93", threshold: "< 75", owner: "Merchandising", severity: "red" as const },
  { metric: "Dispatch SLA", value: "92.4%", threshold: "> 95%", owner: "Ops", severity: "amber" as const },
];

const metricLibrary = [
  { section: "Growth", metric: "Conversion Rate", formula: "Orders / Sessions", range: "2%–4%", cadence: "Daily" },
  { section: "Growth", metric: "AOV", formula: "Net Revenue / Orders", range: "₹1,800–₹3,000", cadence: "Daily" },
  {
    section: "Retention",
    metric: "Repeat Purchase Rate",
    formula: "Customers with 2+ orders / Total customers",
    range: "30%–40%+",
    cadence: "Weekly",
  },
  {
    section: "Profitability",
    metric: "Contribution Margin %",
    formula: "Net Revenue - all variable costs / Net Revenue",
    range: "> 10%",
    cadence: "Weekly",
  },
  {
    section: "Operations",
    metric: "Return Rate",
    formula: "Returned orders / Fulfilled orders",
    range: "< 5%–8%",
    cadence: "Weekly",
  },
  {
    section: "Inventory",
    metric: "Inventory Days",
    formula: "Average Inventory / COGS × 365",
    range: "45–75 days",
    cadence: "Weekly",
  },
  { section: "Cash", metric: "Runway", formula: "Cash / Net Burn", range: "> 12 months", cadence: "Weekly" },
  { section: "Growth", metric: "MER", formula: "Total Revenue / Marketing Spend", range: "Improving trend", cadence: "Weekly" },
  {
    section: "Retention",
    metric: "CAC Payback",
    formula: "Days till gross profit covers CAC",
    range: "60–120 days",
    cadence: "Monthly",
  },
  { section: "Operations", metric: "Dispatch SLA", formula: "Orders dispatched within SLA / Total", range: "> 95%", cadence: "Daily" },
];

const timeRangeOptions: SelectOption[] = [
  { value: "last-30-days", label: "Last 30 days" },
  { value: "last-90-days", label: "Last 90 days" },
  { value: "quarter-to-date", label: "Quarter to date" },
  { value: "year-to-date", label: "Year to date" },
];

const viewModeOptions: SelectOption[] = [
  { value: "founder", label: "Founder View" },
  { value: "growth", label: "Growth View" },
  { value: "finance", label: "Finance View" },
  { value: "ops", label: "Ops View" },
];

const tabOptions: SelectOption[] = [
  { value: "growth", label: "Growth" },
  { value: "retention", label: "Retention" },
  { value: "profitability", label: "Profitability" },
  { value: "operations", label: "Operations" },
  { value: "library", label: "Metric Library" },
];

const trendLines: ChartLine[] = [
  { key: "revenue", color: "#0f172a", label: "Revenue" },
  { key: "gross", color: "#0284c7", label: "Gross Margin" },
  { key: "contribution", color: "#10b981", label: "Contribution" },
];

const cohortLines: ChartLine[] = [
  { key: "d30", color: "#0f172a", label: "30 Day" },
  { key: "d60", color: "#0284c7", label: "60 Day" },
  { key: "d90", color: "#10b981", label: "90 Day" },
];

function statusClasses(status: Status) {
  if (status === "green") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (status === "amber") return "border-amber-200 bg-amber-50 text-amber-700";
  return "border-rose-200 bg-rose-50 text-rose-700";
}

function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl border border-slate-200 bg-white shadow-sm", className)} {...props} />;
}

function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-6 pt-6", className)} {...props} />;
}

function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-lg font-semibold tracking-tight text-slate-900", className)} {...props} />;
}

function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("mt-1 text-sm text-slate-500", className)} {...props} />;
}

function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-6 pb-6", className)} {...props} />;
}

function Badge({
  className,
  variant = "solid",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: "solid" | "outline" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        variant === "outline"
          ? "border-slate-200 bg-white text-slate-600"
          : "border-transparent bg-slate-900 text-white",
        className,
      )}
      {...props}
    />
  );
}

function Button({
  className,
  variant = "solid",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "outline" }) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors",
        variant === "outline"
          ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          : "bg-slate-900 text-white hover:bg-slate-800",
        className,
      )}
      {...props}
    />
  );
}

function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-400",
        className,
      )}
      {...props}
    />
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="mt-3 h-2 rounded-full bg-slate-100">
      <div
        className="h-full rounded-full bg-slate-900 transition-all"
        style={{ width: `${Math.max(0, Math.min(value, 100))}%` }}
      />
    </div>
  );
}

function SelectField({
  ariaLabel,
  className,
  onChange,
  options,
  value,
}: {
  ariaLabel: string;
  className?: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  value: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm", className)}>
      <select
        aria-label={ariaLabel}
        className="w-full bg-transparent text-sm text-slate-700 outline-none"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function SimpleLineChart({
  data,
  lines,
  normalize = false,
  xKey,
}: {
  data: ChartDatum[];
  lines: ChartLine[];
  normalize?: boolean;
  xKey: string;
}) {
  const width = 720;
  const height = 300;
  const paddingX = 28;
  const paddingTop = 18;
  const paddingBottom = 38;
  const sharedValues = data.flatMap((row) => lines.map((line) => Number(row[line.key])));
  const sharedMin = Math.min(...sharedValues);
  const sharedMax = Math.max(...sharedValues);
  const sharedRange = sharedMax - sharedMin || 1;

  const getScale = (line: ChartLine) => {
    if (!normalize) {
      return { min: sharedMin, range: sharedRange };
    }

    const values = data.map((row) => Number(row[line.key]));
    const min = Math.min(...values);
    const max = Math.max(...values);

    return { min, range: max - min || 1 };
  };

  const getX = (index: number) => {
    if (data.length === 1) return width / 2;
    return paddingX + ((width - paddingX * 2) * index) / (data.length - 1);
  };

  const getY = (value: number, min: number, range: number) => {
    return paddingTop + (1 - (value - min) / range) * (height - paddingTop - paddingBottom);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {lines.map((line) => (
          <div key={line.key} className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: line.color }} />
            <span className="font-medium">{line.label}</span>
            <span className="text-slate-400">{String(data[data.length - 1]?.[line.key] ?? "")}</span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
          {[0, 1, 2, 3].map((rowIndex) => {
            const y = paddingTop + ((height - paddingTop - paddingBottom) * rowIndex) / 3;
            return <line key={rowIndex} x1={paddingX} x2={width - paddingX} y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="4 6" />;
          })}

          {lines.map((line) => {
            const scale = getScale(line);
            const points = data
              .map((row, index) => `${getX(index)},${getY(Number(row[line.key]), scale.min, scale.range)}`)
              .join(" ");

            return (
              <polyline
                key={line.key}
                fill="none"
                points={points}
                stroke={line.color}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="4"
              />
            );
          })}

          {lines.flatMap((line) => {
            const scale = getScale(line);

            return data.map((row, index) => (
              <circle
                key={`${line.key}-${String(row[xKey])}`}
                cx={getX(index)}
                cy={getY(Number(row[line.key]), scale.min, scale.range)}
                fill={line.color}
                r="4.5"
                stroke="white"
                strokeWidth="2"
              />
            ));
          })}

          {data.map((row, index) => (
            <text
              key={`${String(row[xKey])}-label`}
              fill="#64748b"
              fontSize="12"
              textAnchor="middle"
              x={getX(index)}
              y={height - 10}
            >
              {String(row[xKey])}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}

function SimpleBarChart({
  data,
  labelKey,
  valueKey,
  valueSuffix = "",
}: {
  data: ChartDatum[];
  labelKey: string;
  valueKey: string;
  valueSuffix?: string;
}) {
  const max = Math.max(...data.map((row) => Number(row[valueKey])), 1);

  return (
    <div className="space-y-4">
      {data.map((row) => {
        const label = String(row[labelKey]);
        const value = Number(row[valueKey]);

        return (
          <div key={label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">{label}</span>
              <span className="text-slate-500">
                {value}
                {valueSuffix}
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-slate-900 transition-all"
                style={{ width: `${(value / max) * 100}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  return <Badge className={statusClasses(status)}>{status.toUpperCase()}</Badge>;
}

function MetricCard({ metric }: { metric: TopMetric }) {
  const Icon = metric.icon;

  return (
    <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 12 }} transition={{ duration: 0.25 }}>
      <Card>
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm text-slate-500">{metric.label}</div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{metric.value}</div>
              <div className="mt-1 text-xs text-slate-500">Target: {metric.target}</div>
            </div>
            <div className="rounded-2xl bg-slate-100 p-3">
              <Icon className="h-5 w-5 text-slate-700" />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div
              className={cn(
                "inline-flex items-center gap-1 text-sm",
                metric.trend === "up" ? "text-emerald-600" : "text-rose-600",
              )}
            >
              {metric.trend === "up" ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
              {metric.delta}
            </div>
            <StatusBadge status={metric.status} />
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500">{metric.hint}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SmallKpi({
  label,
  note,
  progress,
  value,
}: {
  label: string;
  note: string;
  progress?: number;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-1 text-xl font-semibold text-slate-900">{value}</div>
      {typeof progress === "number" ? <ProgressBar value={progress} /> : null}
      <div className="mt-2 text-xs text-slate-500">{note}</div>
    </div>
  );
}

export default function KBeautyFounderDashboardPrototype() {
  const [timeRange, setTimeRange] = useState("last-90-days");
  const [viewMode, setViewMode] = useState("founder");
  const [activeTab, setActiveTab] = useState("growth");
  const [search, setSearch] = useState("");

  const filteredLibrary = useMemo(() => {
    return metricLibrary.filter((item) => {
      const haystack = `${item.section} ${item.metric} ${item.formula} ${item.range} ${item.cadence}`.toLowerCase();
      return haystack.includes(search.toLowerCase());
    });
  }, [search]);

  const timeRangeLabel = useMemo(() => {
    return timeRangeOptions.find((option) => option.value === timeRange)?.label ?? "Last 90 days";
  }, [timeRange]);

  const viewModeLabel = useMemo(() => {
    return viewModeOptions.find((option) => option.value === viewMode)?.label ?? "Founder View";
  }, [viewMode]);

  const handleViewModeChange = (nextViewMode: string) => {
    setViewMode(nextViewMode);

    if (nextViewMode === "growth") {
      setActiveTab("growth");
      return;
    }

    if (nextViewMode === "finance") {
      setActiveTab("profitability");
      return;
    }

    if (nextViewMode === "ops") {
      setActiveTab("operations");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl p-6 md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 shadow-sm">
              <Package className="h-3.5 w-3.5" />
              Founder Operating System · K-Beauty eCommerce
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Founder Metrics Dashboard</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 md:text-base">
              A clickable prototype for a BeautyBarn-style skincare business. Track growth, retention, contribution margin,
              inventory health, operations, and cash on one screen.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <Badge variant="outline" className="rounded-full border-slate-200 bg-white text-slate-600">
                {viewModeLabel}
              </Badge>
              <span>{timeRangeLabel}</span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-300 md:block" />
              <span>Interactive founder dashboard prototype</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:w-[420px]">
            <SelectField
              ariaLabel="Select time range"
              onChange={setTimeRange}
              options={timeRangeOptions}
              value={timeRange}
            />
            <SelectField
              ariaLabel="Choose view"
              onChange={handleViewModeChange}
              options={viewModeOptions}
              value={viewMode}
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-5">
          {topMetrics.map((metric) => (
            <MetricCard key={metric.key} metric={metric} />
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>North Star Trend</CardTitle>
              <CardDescription>Revenue, gross margin, and contribution margin direction over {timeRangeLabel.toLowerCase()}</CardDescription>
            </CardHeader>
            <CardContent>
              <SimpleLineChart data={trendData} lines={trendLines} normalize xKey="month" />
              <p className="mt-4 text-xs text-slate-500">Series are normalized so the chart emphasizes momentum instead of raw scale.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Founder Snapshot</CardTitle>
              <CardDescription>What needs attention right now</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <SmallKpi label="Conversion Rate" note="Healthy for premium skincare" progress={80} value="3.2%" />
              <SmallKpi label="AOV" note="Above neutral basket size" progress={70} value="₹2,090" />
              <SmallKpi label="Repeat Purchase Rate" note="Good, but room to push with CRM" progress={68} value="34%" />
              <SmallKpi label="Inventory Days" note="Healthy overall, but a few laggards need pruning" progress={77} value="58 days" />
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm" role="tablist" aria-label="Dashboard sections">
          <div className="grid w-full grid-cols-2 gap-1 md:grid-cols-5">
            {tabOptions.map((tab) => (
              <button
                key={tab.value}
                aria-selected={activeTab === tab.value}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                  activeTab === tab.value ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100",
                )}
                onClick={() => setActiveTab(tab.value)}
                role="tab"
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "growth" ? (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle>Channel Efficiency</CardTitle>
                  <CardDescription>Budget should follow CAC quality and LTV:CAC, not vanity volume</CardDescription>
                </CardHeader>
                <CardContent>
                  <SimpleBarChart data={channelData} labelKey="channel" valueKey="roas" valueSuffix="x" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Growth Engine</CardTitle>
                  <CardDescription>Daily founder checks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    ["Qualified Sessions", "182k", "Up 14% vs prior period"],
                    ["Add-to-Cart Rate", "6.9%", "Healthy product page performance"],
                    ["Cart Abandonment", "71.2%", "Slightly above ideal threshold"],
                    ["MER", "4.0x", "Good blended efficiency"],
                    ["New Customers", "4,021", "Acquisition still growing"],
                  ].map(([label, value, note]) => (
                    <div key={label} className="rounded-2xl border border-slate-200 p-4">
                      <div className="text-sm text-slate-500">{label}</div>
                      <div className="mt-1 text-xl font-semibold">{value}</div>
                      <div className="mt-1 text-xs text-slate-500">{note}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Channel Drilldown</CardTitle>
                <CardDescription>Click-friendly scorecard for reallocation decisions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                  {channelData.map((row) => (
                    <motion.div
                      key={row.channel}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                      whileHover={{ y: -2 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{row.channel}</div>
                        <StatusBadge status={row.status} />
                      </div>
                      <div className="mt-4 space-y-2 text-sm text-slate-600">
                        <div className="flex justify-between">
                          <span>Spend</span>
                          <span className="font-medium text-slate-900">₹{row.spend}L</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Revenue</span>
                          <span className="font-medium text-slate-900">₹{row.revenue}L</span>
                        </div>
                        <div className="flex justify-between">
                          <span>ROAS</span>
                          <span className="font-medium text-slate-900">{row.roas}x</span>
                        </div>
                        <div className="flex justify-between">
                          <span>CAC</span>
                          <span className="font-medium text-slate-900">₹{row.cac}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>LTV:CAC</span>
                          <span className="font-medium text-slate-900">{row.ltvcac}x</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {activeTab === "retention" ? (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle>Cohort Repurchase Curve</CardTitle>
                  <CardDescription>Beauty wins when second and third orders show up on time</CardDescription>
                </CardHeader>
                <CardContent>
                  <SimpleLineChart data={cohortData} lines={cohortLines} xKey="cohort" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Retention Stack</CardTitle>
                  <CardDescription>The metrics that make acquisition sustainable</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <SmallKpi label="Repeat Purchase Rate" note="Good base for skincare" progress={76} value="34%" />
                  <SmallKpi label="Returning Revenue Share" note="Needs to keep rising outside sale periods" progress={64} value="41%" />
                  <SmallKpi label="Gross Profit LTV" note="Should improve with bundles + replenishment" progress={59} value="₹2,960" />
                  <SmallKpi label="CAC Payback" note="Within acceptable band" progress={72} value="83 days" />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Cohort Table</CardTitle>
                <CardDescription>Simple founder-friendly view of repurchase quality</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <thead className="border-b border-slate-200 text-slate-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Cohort</th>
                        <th className="px-4 py-3 font-medium">30 Day</th>
                        <th className="px-4 py-3 font-medium">60 Day</th>
                        <th className="px-4 py-3 font-medium">90 Day</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cohortData.map((row) => (
                        <tr key={row.cohort} className="border-b border-slate-100">
                          <td className="px-4 py-4 font-medium text-slate-900">{row.cohort}</td>
                          <td className="px-4 py-4">{row.d30}%</td>
                          <td className="px-4 py-4">{row.d60}%</td>
                          <td className="px-4 py-4">{row.d90}%</td>
                          <td className="px-4 py-4">
                            <StatusBadge status={row.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {activeTab === "profitability" ? (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              <SmallKpi label="Gross Margin %" note="Strong for a multi-brand retailer" progress={78} value="44.1%" />
              <SmallKpi label="Discount % of Sales" note="Watch promo dependence" progress={56} value="11.4%" />
              <SmallKpi label="Fulfillment Cost %" note="Within healthy band" progress={74} value="8.7%" />
              <SmallKpi label="Return Cost %" note="Controlled, but fragile" progress={81} value="4.9%" />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Profit Waterfall Mindset</CardTitle>
                <CardDescription>Every growth metric must pair with a margin metric</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
                  {[
                    ["Net Revenue", "₹1.84Cr"],
                    ["COGS", "₹1.03Cr"],
                    ["Gross Profit", "₹81L"],
                    ["Variable Costs", "₹59L"],
                    ["Contribution", "₹22L"],
                    ["EBITDA", "₹7.7L"],
                  ].map(([label, value], index) => (
                    <div
                      key={label}
                      className={cn(
                        "rounded-2xl p-4",
                        index === 0 || index === 2 || index === 4 || index === 5
                          ? "bg-slate-900 text-white"
                          : "border border-slate-200 bg-white text-slate-900",
                      )}
                    >
                      <div className="text-sm opacity-80">{label}</div>
                      <div className="mt-2 text-2xl font-semibold">{value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {activeTab === "operations" ? (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle>Inventory and Hero SKU Health</CardTitle>
                  <CardDescription>Cash gets trapped here before it shows up in finance reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                      <thead className="border-b border-slate-200 text-slate-500">
                        <tr>
                          <th className="px-4 py-3 font-medium">SKU</th>
                          <th className="px-4 py-3 font-medium">Gross Profit</th>
                          <th className="px-4 py-3 font-medium">Sell Through</th>
                          <th className="px-4 py-3 font-medium">Inventory Days</th>
                          <th className="px-4 py-3 font-medium">In Stock</th>
                          <th className="px-4 py-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inventoryData.map((row) => (
                          <tr key={row.sku} className="border-b border-slate-100">
                            <td className="px-4 py-4 font-medium text-slate-900">{row.sku}</td>
                            <td className="px-4 py-4">{row.gp}</td>
                            <td className="px-4 py-4">{row.sellThrough}%</td>
                            <td className="px-4 py-4">{row.days}</td>
                            <td className="px-4 py-4">{row.stock}%</td>
                            <td className="px-4 py-4">
                              <StatusBadge status={row.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ops Pulse</CardTitle>
                  <CardDescription>Daily operational reality</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <SmallKpi label="Dispatch SLA" note="Below ideal threshold" progress={62} value="92.4%" />
                  <SmallKpi label="Delivery SLA" note="Near target, but must stay consistent" progress={74} value="90.8%" />
                  <SmallKpi label="Return Rate" note="Healthy for category" progress={83} value="5.4%" />
                  <SmallKpi label="Hero SKU In-Stock" note="Aim for 95%+" progress={71} value="93.6%" />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Alert Queue</CardTitle>
                <CardDescription>What the founder should ask the team about this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {alertRows.map((row) => (
                    <div key={row.metric} className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-medium">{row.metric}</div>
                        <StatusBadge status={row.severity} />
                      </div>
                      <div className="mt-3 text-2xl font-semibold">{row.value}</div>
                      <div className="mt-1 text-xs text-slate-500">Threshold: {row.threshold}</div>
                      <div className="mt-3 text-xs text-slate-600">Owner: {row.owner}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {activeTab === "library" ? (
          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Metric Library</CardTitle>
                <CardDescription>Search formulas, ranges, and cadence for the operating dashboard</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <Input
                    className="max-w-md"
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search metrics, formulas, ranges..."
                    value={search}
                  />
                  <div className="text-sm text-slate-500">{filteredLibrary.length} metrics shown</div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filteredLibrary.map((item) => (
                    <div key={`${item.section}-${item.metric}`} className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="rounded-full">
                          {item.section}
                        </Badge>
                        <div className="text-xs text-slate-500">{item.cadence}</div>
                      </div>
                      <div className="mt-3 text-lg font-semibold text-slate-900">{item.metric}</div>
                      <div className="mt-2 text-sm text-slate-600">{item.formula}</div>
                      <div className="mt-3 text-xs text-slate-500">Suggested range: {item.range}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <Button>Export Founder View</Button>
          <Button variant="outline">Open Weekly Review</Button>
          <Button variant="outline">Compare Channels</Button>
          <Button variant="outline">Inspect Inventory Risk</Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-2xl bg-slate-100 p-3">
                <ShoppingCart className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm text-slate-500">Growth rule</div>
                <div className="text-sm font-medium">Do not scale spend unless 90-day cohort quality holds.</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-2xl bg-slate-100 p-3">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm text-slate-500">Ops rule</div>
                <div className="text-sm font-medium">Returns, SLA, and inventory belong on the same page as revenue.</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-2xl bg-slate-100 p-3">
                <Boxes className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm text-slate-500">Merchandising rule</div>
                <div className="text-sm font-medium">Hero SKUs and routine builders matter more than endless catalog width.</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
