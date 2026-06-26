import type { AuthMock } from "@/hooks/useAuthMock";
import { cn } from "@/lib/utils";
import { MOCK_ARTICLES } from "@/mocks/articles";
import { MOCK_CONTRACTS } from "@/mocks/contracts";
import { MOCK_TRANSACTIONS } from "@/mocks/transactions";
import { ROLE_LABELS } from "@/mocks/users";
import {
  ArrowLeftRight,
  BookMarked,
  BookOpen,
  Calculator,
  ChevronRight,
  Clock,
  FileText,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";

interface OutletContext {
  auth: AuthMock;
}

const STAT_CARDS = [
  {
    label: "Total Artikel",
    labelEn: "Articles",
    value: "6",
    subtext: "Dalam 8 bab ilmu",
    icon: BookOpen,
    href: "/articles",
    permission: "view_articles" as const,
    gradient: "from-emerald-500/10 to-emerald-600/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    label: "Template Kontrak",
    labelEn: "Contracts",
    value: "5",
    subtext: "Kontrak siap pakai",
    icon: FileText,
    href: "/contracts",
    permission: "view_contracts" as const,
    gradient: "from-accent/10 to-accent/5",
    iconBg: "bg-accent/10",
    iconColor: "text-accent-foreground",
  },
  {
    label: "Panduan Transaksi",
    labelEn: "Transactions",
    value: "8",
    subtext: "Halal, Haram, Syubhat",
    icon: ArrowLeftRight,
    href: "/transactions",
    permission: "view_transactions" as const,
    gradient: "from-blue-500/10 to-blue-600/5",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600",
  },
  {
    label: "Kalkulator Syariah",
    labelEn: "Calculators",
    value: "3",
    subtext: "Zakat, Faraidh, Pembiayaan",
    icon: Calculator,
    href: "/calculators",
    permission: "view_calculators" as const,
    gradient: "from-purple-500/10 to-purple-600/5",
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-600",
  },
];

const QUICK_ACTIONS = [
  {
    title: "Buat Kontrak Baru",
    desc: "Generate akad syariah secara otomatis",
    href: "/contracts",
    icon: FileText,
    permission: "view_contracts" as const,
    color: "border-accent/30 hover:border-accent/60 hover:bg-accent/5",
    iconColor: "text-accent",
  },
  {
    title: "Hitung Zakat",
    desc: "Kalkulator zakat mal dan profesi",
    href: "/calculators",
    icon: Calculator,
    permission: "view_calculators" as const,
    color: "border-primary/30 hover:border-primary/60 hover:bg-primary/5",
    iconColor: "text-primary",
  },
  {
    title: "Baca Artikel",
    desc: "Ensiklopedia keuangan syariah",
    href: "/articles",
    icon: BookOpen,
    permission: "view_articles" as const,
    color: "border-blue-300/40 hover:border-blue-400/60 hover:bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Cek Transaksi",
    desc: "Halal-haram dalam muamalah",
    href: "/transactions",
    icon: ArrowLeftRight,
    permission: "view_transactions" as const,
    color: "border-green-300/40 hover:border-green-400/60 hover:bg-green-50",
    iconColor: "text-green-600",
  },
];

const STATUS_COLORS: Record<string, string> = {
  halal: "bg-emerald-100 text-emerald-800 border-emerald-200",
  haram: "bg-red-100 text-red-800 border-red-200",
  syubhat: "bg-amber-100 text-amber-800 border-amber-200",
  makruh: "bg-orange-100 text-orange-800 border-orange-200",
};

const STATUS_LABELS: Record<string, string> = {
  halal: "Halal",
  haram: "Haram",
  syubhat: "Syubhat",
  makruh: "Makruh",
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Selamat Pagi";
  if (hour < 15) return "Selamat Siang";
  if (hour < 18) return "Selamat Sore";
  return "Selamat Malam";
}

export default function Dashboard() {
  const { auth } = useOutletContext<OutletContext>();
  const featuredArticles = MOCK_ARTICLES.filter((a) => a.featured).slice(0, 3);
  const recentTransactions = MOCK_TRANSACTIONS.slice(0, 4);
  const recentContracts = MOCK_CONTRACTS.slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-hero pattern-geometric-dark">
        <div className="relative z-10 px-6 py-7 sm:px-8 sm:py-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-arabic text-2xl text-gold mb-2 leading-relaxed">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-primary-foreground mt-3">
                {getGreeting()}, {auth.currentUser?.name?.split(" ")[0]}
              </h2>
              <p className="mt-1.5 text-primary-foreground/60 text-sm max-w-md">
                Selamat datang di platform ensiklopedia dan toolkit keuangan
                syariah terpadu.
              </p>
            </div>
            <div className="hidden sm:flex flex-col items-end gap-1">
              <span
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold border",
                  auth.currentUser?.role === "admin"
                    ? "bg-gold/20 text-gold border-gold/30"
                    : auth.currentUser?.role === "manager"
                      ? "bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20"
                      : "bg-primary-foreground/10 text-primary-foreground/80 border-primary-foreground/15",
                )}
              >
                {ROLE_LABELS[auth.currentUser?.role ?? "employee"]}
              </span>
              <p className="text-primary-foreground/40 text-xs">
                {auth.currentUser?.department}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gold/20 flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5 text-gold" />
              </div>
              <div>
                <p className="text-primary-foreground text-base font-bold leading-tight">
                  {MOCK_ARTICLES.length}
                </p>
                <p className="text-primary-foreground/50 text-[10px]">
                  Artikel
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gold/20 flex items-center justify-center">
                <FileText className="w-3.5 h-3.5 text-gold" />
              </div>
              <div>
                <p className="text-primary-foreground text-base font-bold leading-tight">
                  {MOCK_CONTRACTS.length}
                </p>
                <p className="text-primary-foreground/50 text-[10px]">
                  Template
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gold/20 flex items-center justify-center">
                <ArrowLeftRight className="w-3.5 h-3.5 text-gold" />
              </div>
              <div>
                <p className="text-primary-foreground text-base font-bold leading-tight">
                  {MOCK_TRANSACTIONS.length}
                </p>
                <p className="text-primary-foreground/50 text-[10px]">
                  Panduan
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gold/20 flex items-center justify-center">
                <Users className="w-3.5 h-3.5 text-gold" />
              </div>
              <div>
                <p className="text-primary-foreground text-base font-bold leading-tight">
                  5
                </p>
                <p className="text-primary-foreground/50 text-[10px]">
                  Pengguna
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-primary-foreground/5 opacity-50" />
        <div className="absolute -right-4 -top-4 w-32 h-32 rounded-full border border-primary-foreground/5 opacity-50" />
        <div className="absolute right-8 bottom-4 w-16 h-16 rounded-full border border-gold/10 opacity-60" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 stagger-children">
        {STAT_CARDS.filter((c) => auth.can(c.permission)).map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.href}
              className={cn(
                "group relative rounded-xl border border-border bg-card p-4 hover:shadow-sacred transition-all duration-200 hover:-translate-y-0.5 animate-fade-in-up overflow-hidden",
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-50",
                  card.gradient,
                )}
              />
              <div className="relative z-10">
                <div
                  className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center mb-3",
                    card.iconBg,
                  )}
                >
                  <Icon className={cn("w-5 h-5", card.iconColor)} />
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {card.value}
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  {card.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {card.subtext}
                </p>
              </div>
              <ChevronRight className="absolute bottom-3 right-3 w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors" />
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {auth.can("view_articles") && (
          <div className="lg:col-span-2 rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-foreground text-sm">
                  Artikel Unggulan
                </h3>
              </div>
              <Link
                to="/articles"
                className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
              >
                Lihat semua <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="divide-y divide-border">
              {featuredArticles.map((article, i) => (
                <div
                  key={article.id}
                  className={cn(
                    "px-5 py-4 hover:bg-muted/40 transition-colors group animate-fade-in-up",
                  )}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 mt-0.5">
                      <Star className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/articles/${article.slug}`}
                        className="text-sm font-semibold text-foreground hover:text-primary transition-colors line-clamp-1"
                      >
                        {article.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                        {article.summary}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" />
                          {article.readTime} menit baca
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {article.author}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-foreground text-sm">
                Akses Cepat
              </h3>
            </div>
            <div className="p-3 grid grid-cols-2 gap-2">
              {QUICK_ACTIONS.filter((a) => auth.can(a.permission)).map(
                (action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.title}
                      to={action.href}
                      className={cn(
                        "flex flex-col gap-2 p-3 rounded-lg border bg-background/50 transition-all duration-150 group",
                        action.color,
                      )}
                    >
                      <Icon className={cn("w-4 h-4", action.iconColor)} />
                      <div>
                        <p className="text-xs font-semibold text-foreground group-hover:text-foreground">
                          {action.title}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">
                          {action.desc}
                        </p>
                      </div>
                    </Link>
                  );
                },
              )}
            </div>
          </div>

          {auth.can("view_transactions") && (
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
                <div className="flex items-center gap-2">
                  <ArrowLeftRight className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground text-sm">
                    Panduan Transaksi
                  </h3>
                </div>
                <Link
                  to="/transactions"
                  className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
                >
                  Lihat <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="divide-y divide-border">
                {recentTransactions.map((trx) => (
                  <div
                    key={trx.id}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground truncate">
                        {trx.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {trx.category}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold border",
                        STATUS_COLORS[trx.status],
                      )}
                    >
                      {STATUS_LABELS[trx.status]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {auth.can("view_contracts") && (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-foreground text-sm">
                Template Kontrak Syariah
              </h3>
            </div>
            <Link
              to="/contracts"
              className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
            >
              Generator Kontrak <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {recentContracts.map((contract, i) => (
              <div
                key={contract.id}
                className={cn(
                  "px-5 py-4 hover:bg-muted/30 transition-colors animate-fade-in-up",
                )}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <p className="font-arabic text-lg text-accent leading-relaxed mb-1">
                  {contract.nameAr}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {contract.name}
                </p>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                  {contract.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {contract.useCases.slice(0, 2).map((uc) => (
                    <span
                      key={uc}
                      className="px-2 py-0.5 rounded-full bg-primary/8 text-primary text-[10px] font-medium"
                    >
                      {uc}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
