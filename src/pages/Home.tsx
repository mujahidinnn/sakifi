import { ArticleCard } from "@/components/ArticleCard";
import { cn } from "@/lib/utils";
import { MOCK_ARTICLES } from "@/mocks/articles";
import { MOCK_CONTRACTS } from "@/mocks/contracts";
import { MOCK_TRANSACTIONS } from "@/mocks/transactions";
import {
  ArrowLeftRight,
  BookOpen,
  Calculator,
  ChevronRight,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

// ── Image constants ──────────────────────────────────────────────────────
const IMG_HERO_GARDEN =
  "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/hero-garden_27c15f10.png";
const IMG_TOOL_KONTRAK =
  "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/tool-kontrak_af9af999.png";
const IMG_TOOL_ZAKAT =
  "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/tool-zakat_bdaa779b.png";
const IMG_TOOL_ENSIKLO =
  "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/tool-ensiklopedia_421d683f.png";
const IMG_TOOL_TRX =
  "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/tool-transaksi_aa2516a3.png";

// ── Status badge config ──────────────────────────────────────────────────
const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  halal: {
    label: "Halal",
    cls: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  haram: { label: "Haram", cls: "bg-red-100 text-red-800 border-red-200" },
  syubhat: {
    label: "Syubhat",
    cls: "bg-amber-100 text-amber-800 border-amber-200",
  },
  makruh: {
    label: "Makruh",
    cls: "bg-orange-100 text-orange-800 border-orange-200",
  },
};

// ── Transaction row item ────────────────────────────────────────────────
function TransactionRow({ trx }: { trx: (typeof MOCK_TRANSACTIONS)[0] }) {
  const badge = STATUS_BADGE[trx.status] ?? STATUS_BADGE.syubhat;
  return (
    <div className="flex items-center gap-2 py-2.5 px-3 rounded-xl hover:bg-muted/50 transition-colors">
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-foreground truncate">
          {trx.name}
        </p>
        <p className="text-[10px] text-muted-foreground">{trx.category}</p>
      </div>
      <span
        className={cn(
          "shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap",
          badge.cls,
        )}
      >
        {badge.label}
      </span>
    </div>
  );
}

// ── Paper contract document preview ────────────────────────────────────
function ContractPaper({ contract }: { contract: (typeof MOCK_CONTRACTS)[0] }) {
  return (
    <Link
      to="/contracts"
      className="group flex-1 rounded-2xl border-2 border-accent/30 bg-[#FDFBF4] dark:bg-muted hover:border-accent/60 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col min-w-0"
    >
      <div className="px-3 py-3 border-b border-accent/20 flex items-center justify-center gap-1.5">
        <span className="font-arabic text-base text-accent dark:text-amber-300 leading-relaxed">
          {contract.nameAr.slice(0, 6)}
        </span>
      </div>
      <div className="flex-1 px-3">
        <p className="font-bold text-[11px] text-primary dark:text-emerald-400 text-center">
          {contract.name}
        </p>
        {[100, 85, 95, 70, 90, 75, 85, 65].map((w, i) => (
          <div
            key={i}
            className="h-1 rounded-full bg-black/25 mb-[1px]"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
      <div className="px-3 py-2 grid grid-cols-2 gap-2">
        {[0, 1].map((i) => (
          <div key={i} className="space-y-1">
            <div className="h-3 border-b border-dashed border-black" />
            <div className="h-1 rounded-full bg-black/25 w-3/4 mx-auto" />
          </div>
        ))}
      </div>
      <div className="px-3 pb-2 pt-1 text-center">
        <span className="text-[10px] text-primary/60 dark:text-zinc-400 group-hover:text-primary dark:group-hover:text-white font-medium transition-colors">
          Gunakan Template
        </span>
      </div>
    </Link>
  );
}

// ── Main Home Page ──────────────────────────────────────────────────────
export default function Home() {
  const gridArticles = MOCK_ARTICLES.slice(0, 8);
  const previewTransactions = MOCK_TRANSACTIONS.slice(0, 6);
  const previewContracts = MOCK_CONTRACTS.slice(0, 3);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
          {/* ════════════════════════════════════════════════════════
              LEFT COLUMN
              ════════════════════════════════════════════════════════ */}
          <div className="space-y-8 min-w-0">
            <div
              className="relative rounded-3xl border border-border shadow-sm overflow-hidden min-h-[320px] bg-cover bg-right bg-no-repeat flex items-center"
              style={{ backgroundImage: `url(${IMG_HERO_GARDEN})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-background from-[15%] via-background/80 via-[65%] to-transparent pointer-events-none" />
              <div className="relative z-10 p-7 sm:p-10 flex flex-col justify-center max-w-[65%]">
                <p className="font-arabic text-2xl text-accent leading-loose mb-3 drop-shadow-sm">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight tracking-tight">
                  The <span className="text-primary">Sakifi</span> Knowledge
                  Garden
                </h1>

                <p className="mt-2.5 text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                  Ensiklopedia keuangan syariah terlengkap — dalil Al-Qur'an,
                  Hadith, dan fatwa ulama di ujung jari Anda.
                </p>

                <div className="mt-6 flex items-center gap-4 flex-wrap">
                  {[
                    {
                      label: "Artikel",
                      href: "/articles",
                      icon: BookOpen,
                      ring: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/30",
                    },
                    {
                      label: "Kontrak",
                      href: "/contracts",
                      icon: FileText,
                      ring: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/30",
                    },
                    {
                      label: "Zakat",
                      href: "/calculators",
                      icon: Calculator,
                      ring: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/30",
                    },
                    {
                      label: "Transaksi",
                      href: "/transactions",
                      icon: ArrowLeftRight,
                      ring: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/30",
                    },
                  ].map(({ label, href, icon: Icon, ring }) => (
                    <Link
                      key={href}
                      to={href}
                      className="group flex flex-col items-center gap-1.5 w-[60px]"
                    >
                      <div
                        className={cn(
                          "w-12 h-12 rounded-full border flex items-center justify-center shadow-sm",
                          "transition-all duration-200 group-hover:scale-110 group-hover:shadow-md",
                          ring,
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-foreground/70 group-hover:text-foreground transition-colors whitespace-nowrap">
                        {label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-foreground">
                  Artikel Unggulan
                </h2>
                <Link
                  to="/articles"
                  className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
                >
                  Lihat Semua <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 stagger-children">
                {gridArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    variant="home-grid"
                    className="animate-fade-in-up"
                  />
                ))}
              </div>
            </section>
          </div>

          {/* ════════════════════════════════════════════════════════
              RIGHT COLUMN
              ════════════════════════════════════════════════════════ */}
          <aside className="space-y-5 lg:sticky lg:top-20">
            <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <h3 className="font-bold text-sm text-foreground">
                  Alat Bantu Praktis
                </h3>
              </div>
              <div className="p-4 grid grid-cols-2 gap-3">
                {[
                  {
                    label: "Buat Kontrak Syariah Baru",
                    href: "/contracts",
                    img: IMG_TOOL_KONTRAK,
                  },
                  {
                    label: "Hitung Zakat Anda",
                    href: "/calculators",
                    img: IMG_TOOL_ZAKAT,
                  },
                  {
                    label: "Jelajah Ensiklopedia",
                    href: "/articles",
                    img: IMG_TOOL_ENSIKLO,
                  },
                  {
                    label: "Cek Status Transaksi",
                    href: "/transactions",
                    img: IMG_TOOL_TRX,
                  },
                ].map((tool) => (
                  <Link
                    key={tool.href}
                    to={tool.href}
                    className="group rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-md transition-all duration-200"
                  >
                    <div className="h-28 overflow-hidden relative">
                      <img
                        src={tool.img}
                        alt={tool.label}
                        crossOrigin="anonymous"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    <div className="px-3 py-2.5 flex items-center justify-between gap-1">
                      <p className="text-xs font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                        {tool.label}
                      </p>
                      <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <h3 className="font-bold text-sm text-foreground">
                  Panduan Transaksi
                </h3>
                <Link
                  to="/transactions"
                  className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
                >
                  Lihat <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="p-3 grid grid-cols-2 gap-1">
                {previewTransactions.map((trx) => (
                  <TransactionRow key={trx.id} trx={trx} />
                ))}
              </div>
              <div className="px-4 pb-3">
                <Link
                  to="/transactions"
                  className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
                >
                  Lihat semua {MOCK_TRANSACTIONS.length} panduan{" "}
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <h3 className="font-bold text-sm text-foreground">
                  Template Kontrak Syariah
                </h3>
                <Link
                  to="/contracts"
                  className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
                >
                  Generator <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="p-4 flex gap-3 items-stretch">
                {previewContracts.map((contract) => (
                  <ContractPaper key={contract.id} contract={contract} />
                ))}
              </div>
              <div className="px-4 pb-4">
                <Link
                  to="/contracts"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Buat Kontrak Baru
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
