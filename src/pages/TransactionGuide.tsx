import { ShariaCitation } from "@/components/ShariaCitation";
import { cn } from "@/lib/utils";
import { MOCK_TRANSACTIONS } from "@/mocks/transactions";
import type { TransactionStatus } from "@/types";
import {
  AlertCircle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from "lucide-react";
import { useState } from "react";

type Filter = TransactionStatus | "all";

const STATUS_CONFIG: Record<
  TransactionStatus,
  {
    label: string;
    labelBig: string;
    bg: string;
    text: string;
    border: string;
    icon: typeof CheckCircle;
    cardBorder: string;
    headerBg: string;
    dot: string;
  }
> = {
  halal: {
    label: "Halal",
    labelBig: "HALAL",
    bg: "bg-emerald-100 dark:bg-emerald-900/40",
    text: "text-emerald-800 dark:text-emerald-300",
    border: "border-emerald-200 dark:border-emerald-800",
    icon: CheckCircle,
    cardBorder:
      "border-emerald-200 hover:border-emerald-400 dark:border-emerald-800 dark:hover:border-emerald-600",
    headerBg: "bg-emerald-50 dark:bg-emerald-950/60",
    dot: "bg-emerald-500",
  },
  haram: {
    label: "Haram",
    labelBig: "HARAM",
    bg: "bg-red-100 dark:bg-red-900/40",
    text: "text-red-800 dark:text-red-300",
    border: "border-red-200 dark:border-red-800",
    icon: AlertCircle,
    cardBorder:
      "border-red-200 hover:border-red-400 dark:border-red-800 dark:hover:border-red-600",
    headerBg: "bg-red-50 dark:bg-red-950/60",
    dot: "bg-red-500",
  },
  syubhat: {
    label: "Syubhat",
    labelBig: "SYUBHAT",
    bg: "bg-amber-100 dark:bg-amber-900/40",
    text: "text-amber-800 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-800",
    icon: HelpCircle,
    cardBorder:
      "border-amber-200 hover:border-amber-400 dark:border-amber-800 dark:hover:border-amber-600",
    headerBg: "bg-amber-50 dark:bg-amber-950/60",
    dot: "bg-amber-500",
  },
  makruh: {
    label: "Makruh",
    labelBig: "MAKRUH",
    bg: "bg-orange-100 dark:bg-orange-900/40",
    text: "text-orange-800 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-800",
    icon: HelpCircle,
    cardBorder:
      "border-orange-200 hover:border-orange-400 dark:border-orange-800 dark:hover:border-orange-600",
    headerBg: "bg-orange-50 dark:bg-orange-950/60",
    dot: "bg-orange-500",
  },
};

export default function TransactionGuide() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    filter === "all"
      ? MOCK_TRANSACTIONS
      : MOCK_TRANSACTIONS.filter((t) => t.status === filter);

  const counts = {
    all: MOCK_TRANSACTIONS.length,
    halal: MOCK_TRANSACTIONS.filter((t) => t.status === "halal").length,
    haram: MOCK_TRANSACTIONS.filter((t) => t.status === "haram").length,
    syubhat: MOCK_TRANSACTIONS.filter((t) => t.status === "syubhat").length,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8 animate-fade-in">
        <p className="font-arabic text-xl text-accent mb-1">
          الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          Panduan Transaksi
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl">
          "Yang halal itu jelas, yang haram itu jelas." Katalog interaktif untuk
          mengetahui status syariah berbagai transaksi keuangan modern.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8">
        {(["halal", "haram", "syubhat"] as TransactionStatus[]).map(
          (status) => {
            const cfg = STATUS_CONFIG[status];
            const Icon = cfg.icon;
            return (
              <div
                key={status}
                className={cn("rounded-xl border p-4", cfg.bg, cfg.border)}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={cn("w-4 h-4", cfg.text)} />
                  <span className={cn("font-bold text-sm", cfg.text)}>
                    {cfg.labelBig}
                  </span>
                </div>
                <p
                  className={cn(
                    "text-xs leading-relaxed",
                    cfg.text,
                    "opacity-80",
                  )}
                >
                  {status === "halal" &&
                    "Dibolehkan dan baik menurut syariah Islam."}
                  {status === "haram" &&
                    "Dilarang tegas karena bertentangan dengan syariah."}
                  {status === "syubhat" &&
                    "Abu-abu, ada perbedaan pendapat ulama. Hati-hati."}
                </p>
              </div>
            );
          },
        )}
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {(
          [
            { key: "all", label: `Semua (${counts.all})` },
            { key: "halal", label: `Halal (${counts.halal})` },
            { key: "haram", label: `Haram (${counts.haram})` },
            { key: "syubhat", label: `Syubhat (${counts.syubhat})` },
          ] as { key: Filter; label: string }[]
        ).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              filter === tab.key
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-3 stagger-children">
        {filtered.map((trx) => {
          const cfg = STATUS_CONFIG[trx.status];
          const Icon = cfg.icon;
          const isExpanded = expandedId === trx.id;

          return (
            <div
              key={trx.id}
              className={cn(
                "rounded-2xl border bg-card overflow-hidden transition-all duration-200 animate-fade-in-up",
                cfg.cardBorder,
              )}
            >
              <button
                className="w-full flex items-start gap-4 p-5 text-left hover:bg-muted/20 transition-colors"
                onClick={() => setExpandedId(isExpanded ? null : trx.id)}
              >
                <div
                  className={cn(
                    "mt-0.5 shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                    cfg.bg,
                  )}
                >
                  <Icon className={cn("w-4 h-4", cfg.text)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 flex-wrap">
                    <h3 className="font-bold text-sm text-foreground">
                      {trx.name}
                    </h3>
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex-shrink-0",
                        cfg.bg,
                        cfg.text,
                        cfg.border,
                      )}
                    >
                      {cfg.labelBig}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {trx.category}
                  </p>
                  <p className="text-xs text-foreground/80 mt-1.5 line-clamp-2">
                    {trx.description}
                  </p>
                </div>
                <div className="shrink-0 mt-1">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div
                  className={cn(
                    "border-t px-5 pb-5 pt-4",
                    cfg.border,
                    cfg.headerBg,
                  )}
                >
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                        Alasan Hukum
                      </p>
                      <p className="text-sm text-foreground leading-relaxed">
                        {trx.reason}
                      </p>
                    </div>

                    {trx.examples.length > 0 && (
                      <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                          Contoh Nyata
                        </p>
                        <ul className="space-y-1">
                          {trx.examples.map((ex) => (
                            <li
                              key={ex}
                              className="text-sm text-foreground flex items-center gap-2"
                            >
                              <span
                                className={cn(
                                  "w-1.5 h-1.5 rounded-full shrink-0",
                                  cfg.dot,
                                )}
                              />
                              {ex}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {trx.alternatives && trx.alternatives.length > 0 && (
                      <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 p-3">
                        <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide mb-1.5">
                          Alternatif Syariah
                        </p>
                        <ul className="space-y-1">
                          {trx.alternatives.map((alt) => (
                            <li
                              key={alt}
                              className="text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-2"
                            >
                              <CheckCircle className="w-3 h-3 text-emerald-500 shrink-0" />
                              {alt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {trx.citations.length > 0 && (
                      <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1.5">
                          Dalil
                        </p>
                        {trx.citations.map((citation) => (
                          <ShariaCitation
                            key={citation.id}
                            citation={citation}
                            className="my-2"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
