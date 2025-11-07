"use client";

import { useMemo, useState } from "react";

type Expense = {
  id: number;
  date: string;
  description: string;
  category: keyof typeof CATEGORY_BUDGETS;
  account: "Checking" | "Credit Card" | "Cash";
  amount: number;
  status: "posted" | "upcoming";
  tags?: string[];
};

type UpcomingCommitment = {
  id: number;
  name: string;
  dueDate: string;
  amount: number;
  category: keyof typeof CATEGORY_BUDGETS;
};

const MONTH_OPTIONS = [
  { value: "2024-02", label: "February 2024" },
  { value: "2024-03", label: "March 2024" },
  { value: "2024-04", label: "April 2024" },
  { value: "2024-05", label: "May 2024" },
] as const;

const CATEGORY_BUDGETS = {
  Housing: 1400,
  Groceries: 480,
  Transport: 180,
  Subscriptions: 130,
  Wellness: 120,
  Dining: 260,
} as const;

const EXPENSES: Expense[] = [
  {
    id: 1,
    date: "2024-05-02",
    description: "Whole Foods Market",
    category: "Groceries",
    account: "Checking",
    amount: 78.34,
    status: "posted",
    tags: ["essentials"],
  },
  {
    id: 2,
    date: "2024-05-04",
    description: "Metro Pass Reload",
    category: "Transport",
    account: "Credit Card",
    amount: 42.0,
    status: "posted",
    tags: ["commute"],
  },
  {
    id: 3,
    date: "2024-05-05",
    description: "Spotify Duo",
    category: "Subscriptions",
    account: "Credit Card",
    amount: 16.99,
    status: "posted",
    tags: ["music"],
  },
  {
    id: 4,
    date: "2024-05-07",
    description: "Morning Brew Café",
    category: "Dining",
    account: "Cash",
    amount: 13.5,
    status: "posted",
    tags: ["treat"],
  },
  {
    id: 5,
    date: "2024-05-10",
    description: "Rent — 2211 Pine Street",
    category: "Housing",
    account: "Checking",
    amount: 1325.0,
    status: "posted",
    tags: ["fixed"],
  },
  {
    id: 6,
    date: "2024-05-11",
    description: "ClassPass Credit Pack",
    category: "Wellness",
    account: "Credit Card",
    amount: 72.0,
    status: "posted",
    tags: ["fitness"],
  },
  {
    id: 7,
    date: "2024-05-13",
    description: "Trader Joe’s",
    category: "Groceries",
    account: "Checking",
    amount: 54.12,
    status: "posted",
    tags: ["essentials"],
  },
  {
    id: 8,
    date: "2024-05-18",
    description: "Amtrak — Weekend Trip",
    category: "Transport",
    account: "Credit Card",
    amount: 96.5,
    status: "posted",
    tags: ["travel"],
  },
  {
    id: 9,
    date: "2024-05-19",
    description: "Dinner at Juniper",
    category: "Dining",
    account: "Credit Card",
    amount: 74.25,
    status: "posted",
    tags: ["social"],
  },
  {
    id: 10,
    date: "2024-05-22",
    description: "Netflix",
    category: "Subscriptions",
    account: "Credit Card",
    amount: 15.49,
    status: "posted",
    tags: ["entertainment"],
  },
  {
    id: 11,
    date: "2024-05-25",
    description: "Pilates Studio",
    category: "Wellness",
    account: "Checking",
    amount: 38.0,
    status: "posted",
    tags: ["fitness"],
  },
  {
    id: 12,
    date: "2024-05-27",
    description: "Neighborhood Farmers Market",
    category: "Groceries",
    account: "Cash",
    amount: 28.78,
    status: "posted",
    tags: ["local"],
  },
  {
    id: 13,
    date: "2024-05-28",
    description: "Fuel — Shell",
    category: "Transport",
    account: "Credit Card",
    amount: 33.4,
    status: "posted",
    tags: ["commute"],
  },
  {
    id: 14,
    date: "2024-05-29",
    description: "Lunch with team",
    category: "Dining",
    account: "Credit Card",
    amount: 26.75,
    status: "posted",
    tags: ["work"],
  },
  {
    id: 15,
    date: "2024-05-31",
    description: "Apartment Wi-Fi",
    category: "Subscriptions",
    account: "Checking",
    amount: 65.0,
    status: "upcoming",
    tags: ["utility"],
  },
  {
    id: 16,
    date: "2024-04-16",
    description: "Trader Joe’s",
    category: "Groceries",
    account: "Checking",
    amount: 51.28,
    status: "posted",
  },
  {
    id: 17,
    date: "2024-04-22",
    description: "Lyft ride",
    category: "Transport",
    account: "Credit Card",
    amount: 18.7,
    status: "posted",
  },
  {
    id: 18,
    date: "2024-04-24",
    description: "Evening at Pizzeria Uno",
    category: "Dining",
    account: "Credit Card",
    amount: 43.9,
    status: "posted",
  },
  {
    id: 19,
    date: "2024-03-08",
    description: "Blue Bottle Coffee",
    category: "Dining",
    account: "Credit Card",
    amount: 18.2,
    status: "posted",
  },
  {
    id: 20,
    date: "2024-03-18",
    description: "Trader Joe’s",
    category: "Groceries",
    account: "Checking",
    amount: 63.45,
    status: "posted",
  },
  {
    id: 21,
    date: "2024-03-30",
    description: "Lyft ride",
    category: "Transport",
    account: "Credit Card",
    amount: 24.5,
    status: "posted",
  },
  {
    id: 22,
    date: "2024-02-12",
    description: "Monthly Rent",
    category: "Housing",
    account: "Checking",
    amount: 1325.0,
    status: "posted",
  },
  {
    id: 23,
    date: "2024-02-13",
    description: "Hulu",
    category: "Subscriptions",
    account: "Credit Card",
    amount: 17.99,
    status: "posted",
  },
  {
    id: 24,
    date: "2024-02-19",
    description: "Uber Eats",
    category: "Dining",
    account: "Credit Card",
    amount: 29.75,
    status: "posted",
  },
] as const;

const UPCOMING_PAYMENTS: UpcomingCommitment[] = [
  {
    id: 1,
    name: "BlueShield Premium",
    dueDate: "2024-06-02",
    amount: 212,
    category: "Wellness",
  },
  {
    id: 2,
    name: "Credit Card Statement",
    dueDate: "2024-06-05",
    amount: 635,
    category: "Dining",
  },
  {
    id: 3,
    name: "Calm Annual Plan",
    dueDate: "2024-06-09",
    amount: 69,
    category: "Wellness",
  },
] as const;

const MONTHLY_TARGET = 2600;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const preciseCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(date));

const formatMonthLabel = (month: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(`${month}-01`));

const calcMonthFromDate = (date: string) => date.slice(0, 7);

export default function Home() {
  const [selectedMonth, setSelectedMonth] = useState<
    (typeof MONTH_OPTIONS)[number]["value"] | "all"
  >("2024-05");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredExpenses = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();
    return EXPENSES.filter((expense) => {
      const matchesMonth =
        selectedMonth === "all" || calcMonthFromDate(expense.date) === selectedMonth;
      const matchesSearch =
        normalizedTerm.length === 0 ||
        expense.description.toLowerCase().includes(normalizedTerm) ||
        expense.category.toLowerCase().includes(normalizedTerm) ||
        expense.tags?.some((tag) => tag.toLowerCase().includes(normalizedTerm));

      return matchesMonth && matchesSearch && expense.status !== "upcoming";
    }).sort((a, b) => (a.date > b.date ? -1 : 1));
  }, [searchTerm, selectedMonth]);

  const monthlyTrend = useMemo(() => {
    const trendMap = new Map<string, number>();
    EXPENSES.forEach((expense) => {
      if (expense.status === "upcoming") return;
      const month = calcMonthFromDate(expense.date);
      trendMap.set(month, (trendMap.get(month) ?? 0) + expense.amount);
    });

    return Array.from(trendMap.entries())
      .sort(([a], [b]) => (a > b ? 1 : -1))
      .slice(-6);
  }, []);

  const categoryTotals = useMemo(() => {
    const totals = new Map<Expense["category"], number>();
    filteredExpenses.forEach((expense) => {
      totals.set(expense.category, (totals.get(expense.category) ?? 0) + expense.amount);
    });
    return totals;
  }, [filteredExpenses]);

  const totalSpent = filteredExpenses.reduce((acc, expense) => acc + expense.amount, 0);
  const remainingBudget = Math.max(MONTHLY_TARGET - totalSpent, 0);
  const amountToTarget = remainingBudget;

  const topCategory = useMemo(() => {
    return Array.from(categoryTotals.entries())
      .sort(([, valueA], [, valueB]) => valueB - valueA)[0];
  }, [categoryTotals]);

  const topCategoryShare =
    totalSpent > 0 && topCategory ? Math.round((topCategory[1] / totalSpent) * 100) : 0;

  const trendMax = monthlyTrend.reduce((max, [, value]) => Math.max(max, value), 0) || 1;

  const activeMonthLabel =
    selectedMonth === "all" ? "All activity" : formatMonthLabel(selectedMonth);

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-4 pb-16 pt-12 sm:px-8">
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-slate-400">
            Ledgerly
          </span>
          <h1 className="text-3xl font-semibold text-slate-100 sm:text-4xl">
            Minimalist expense dashboard
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Monitor spending, spot trends, and stay ahead of upcoming payments. Designed with a
            quiet interface so the important numbers stay in focus.
          </p>
        </div>

        <div className="flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 backdrop-blur">
            <label htmlFor="month" className="text-xs uppercase tracking-[0.25em] text-slate-300">
              Period
            </label>
            <select
              id="month"
              value={selectedMonth}
              onChange={(event) => setSelectedMonth(event.target.value as typeof selectedMonth)}
              className="appearance-none rounded-full bg-transparent px-2 py-1 text-sm font-medium text-slate-100 outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
            >
              <option value="all">All activity</option>
              {MONTH_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-lg shadow-slate-950/40 outline-none backdrop-blur sm:w-auto">
            <svg
              className="h-4 w-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
              />
            </svg>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search merchants, tags, categories…"
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-xl shadow-slate-950/50">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
            Total spent
            <span className="rounded-full bg-slate-800 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
              {activeMonthLabel}
            </span>
          </div>
          <p className="mt-4 text-3xl font-semibold text-slate-50 sm:text-4xl">
            {currency.format(totalSpent)}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            {preciseCurrency.format(amountToTarget)} left to stay under the monthly
            target of {currency.format(MONTHLY_TARGET)}.
          </p>
          <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-400 transition-all"
              style={{
                width: `${Math.min((totalSpent / MONTHLY_TARGET) * 100, 100)}%`,
              }}
            />
          </div>
        </article>

        <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-xl shadow-slate-950/50">
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Remaining balance
          </div>
          <p className="mt-4 text-3xl font-semibold text-emerald-300 sm:text-4xl">
            {currency.format(remainingBudget)}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Automatically sweeps to savings on the last day of the month.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-slate-300">
            {UPCOMING_PAYMENTS.map((payment) => (
              <li key={payment.id} className="flex items-center justify-between">
                <span className="text-slate-400">{payment.name}</span>
                <span className="font-medium text-slate-100">
                  {preciseCurrency.format(payment.amount)}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-xl shadow-slate-950/50">
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Top category</div>
          {topCategory ? (
            <>
              <p className="mt-4 text-lg font-medium text-slate-200">
                {topCategory[0]} — {preciseCurrency.format(topCategory[1])}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                {topCategoryShare}% of spending this period.
              </p>
              <div className="mt-6 space-y-3">
                {Object.entries(CATEGORY_BUDGETS).map(([category, budget]) => {
                  const spent = categoryTotals.get(category as Expense["category"]) ?? 0;
                  const percent = Math.min((spent / budget) * 100, 100);
                  return (
                    <div key={category}>
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>{category}</span>
                        <span>
                          {preciseCurrency.format(spent)} / {preciseCurrency.format(budget)}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-rose-400"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-slate-400">No spending recorded for this window.</p>
          )}
        </article>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-xl shadow-slate-950/50 lg:col-span-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
                Monthly rhythm
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Six month view of total outflow. Hover to inspect individual months.
              </p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-6 gap-3">
            {monthlyTrend.map(([month, total]) => {
              const height = (total / trendMax) * 180;
              return (
                <div key={month} className="flex flex-col items-center gap-3">
                  <div className="flex h-48 w-full items-end rounded-2xl bg-slate-900/40 p-1">
                    <div
                      className="w-full rounded-xl bg-sky-400/80 shadow-[0_0_20px_rgba(56,189,248,0.6)] transition hover:bg-sky-300"
                      style={{ height }}
                      title={`${formatMonthLabel(month)} — ${preciseCurrency.format(total)}`}
                    />
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Intl.DateTimeFormat("en-US", {
                      month: "short",
                    }).format(new Date(`${month}-01`))}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-xl shadow-slate-950/50 lg:col-span-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Upcoming commitments
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Auto reminders fire 3 days before the due date.
            </p>
          </div>
          <ul className="space-y-3 text-sm">
            {UPCOMING_PAYMENTS.map((payment) => (
              <li
                key={payment.id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3"
              >
                <div>
                  <p className="font-medium text-slate-100">{payment.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    {payment.category} · due {formatDate(payment.dueDate)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-slate-200">
                  {preciseCurrency.format(payment.amount)}
                </span>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-dashed border-slate-700/80 bg-slate-950/40 px-4 py-5 text-center text-sm text-slate-400">
            Syncs with your checking, credit, and savings accounts nightly at 1:00am.
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-slate-950/60 shadow-xl shadow-slate-950/50">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Expense ledger
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {filteredExpenses.length} transactions · {activeMonthLabel}
            </p>
          </div>
          <button
            type="button"
            className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-white/25 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400/70 sm:flex"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m7-7H5" />
            </svg>
            Log expense
          </button>
        </div>

        <div className="divide-y divide-white/5">
          {filteredExpenses.map((expense) => (
            <article
              key={expense.id}
              className="flex flex-col gap-3 px-6 py-4 text-sm text-slate-200 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900/70 text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
                  {expense.category.slice(0, 2)}
                </span>
                <div>
                  <p className="font-medium text-slate-50">{expense.description}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    {expense.category} · {expense.account}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start gap-1 text-sm text-slate-400 md:flex-row md:items-center md:gap-8">
                <span className="font-medium text-slate-200">
                  {preciseCurrency.format(expense.amount)}
                </span>
                <span>{formatDate(expense.date)}</span>
                {expense.tags?.length ? (
                  <div className="flex flex-wrap gap-2">
                    {expense.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-700/80 px-2 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}

          {!filteredExpenses.length ? (
            <div className="px-6 py-12 text-center text-sm text-slate-500">
              Nothing to show for this view. Try widening the period or clearing the search filter.
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
