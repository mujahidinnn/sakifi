import { cn } from "@/lib/utils";
import { COVER_COLORS } from "@/mocks/articles";
import type { Article } from "@/types";
import { Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface ArticleCardProps {
  article: Article;
  variant?: "default" | "featured" | "compact" | "home-grid";
  className?: string;
}

const CHAPTER_LABELS: Record<string, string> = {
  "fiqh-muamalah": "Fiqh Muamalah",
  riba: "Riba & Larangan",
  "gharar-maysir": "Gharar & Maysir",
  "islamic-banking": "Perbankan Islam",
  "zakat-wakaf": "Zakat & Wakaf",
  "hibah-wasiat": "Hibah & Wasiat",
  "asuransi-syariah": "Asuransi Syariah",
  "pasar-modal-syariah": "Pasar Modal",
};

export function ArticleCard({
  article,
  variant = "default",
  className,
}: ArticleCardProps) {
  const coverGradient =
    COVER_COLORS[article.chapter] ?? "from-primary to-primary/80";
  const chapterLabel = CHAPTER_LABELS[article.chapter] ?? article.chapter;

  // ── Featured card (used in ArticlesHub) ────────────────────────────────
  if (variant === "featured") {
    return (
      <Link
        to={`/articles/${article.slug}`}
        className={cn(
          "group relative rounded-3xl overflow-hidden flex flex-col hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5",
          className,
        )}
      >
        <div
          className={cn(
            "relative h-44 overflow-hidden",
            !article.coverImage && `bg-gradient-to-br ${coverGradient}`,
          )}
        >
          {article.coverImage ? (
            <>
              <img
                src={article.coverImage}
                alt={article.title}
                crossOrigin="anonymous"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            </>
          ) : (
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-br pattern-geometric-dark",
                coverGradient,
              )}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <span className="font-arabic text-8xl text-white select-none">
                  ع
                </span>
              </div>
            </div>
          )}
          <div className="absolute bottom-3 left-4">
            <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-[11px] font-semibold backdrop-blur-sm border border-white/20">
              {chapterLabel}
            </span>
          </div>
        </div>
        <div className="flex-1 p-5 bg-card border border-t-0 border-border rounded-b-3xl">
          <h3 className="font-bold text-base text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {article.summary}
          </p>
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {article.readTime} menit
            </span>
            <span>{article.citations.length} dalil</span>
          </div>
          <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {article.author}
            </span>
            <span className="text-xs font-semibold text-primary group-hover:underline">
              Selengkapnya &rarr;
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // ── Home grid card (new variant: photo top, title+desc+citasi button) ──
  if (variant === "home-grid") {
    return (
      <Link
        to={`/articles/${article.slug}`}
        className={cn(
          "group flex flex-col rounded-2xl overflow-hidden border border-border bg-card hover:shadow-md transition-all duration-200 hover:-translate-y-0.5",
          className,
        )}
      >
        <div className="relative aspect-square overflow-hidden">
          {article.coverImage ? (
            <>
              <img
                src={article.coverImage}
                alt={article.title}
                crossOrigin="anonymous"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </>
          ) : (
            <div
              className={cn(
                "w-full h-full bg-gradient-to-br pattern-geometric-dark",
                coverGradient,
              )}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <span className="font-arabic text-6xl text-white select-none">
                  ع
                </span>
              </div>
            </div>
          )}
          <div className="absolute top-2 left-2">
            <span className="px-2 py-0.5 rounded-full bg-black/50 text-white text-[10px] font-semibold backdrop-blur-sm">
              {chapterLabel}
            </span>
          </div>
          {article.featured && (
            <div className="absolute top-2 right-2">
              <span className="px-2 py-0.5 rounded-full bg-gold/90 text-accent-foreground text-[10px] font-bold">
                Unggulan
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-col flex-1 p-3.5">
          <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug flex-1">
            {article.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {article.summary}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <Link
              to={`/articles/${article.slug}`}
              className="inline-flex items-center px-3 py-1.5 rounded-full border border-primary/40 text-primary text-[11px] font-semibold hover:bg-primary/5 transition-colors"
            >
              Selengkapnya
            </Link>
            <span className="text-[10px] text-muted-foreground">
              {article.readTime} mnt
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // ── Compact list item ───────────────────────────────────────────────────
  if (variant === "compact") {
    return (
      <Link
        to={`/articles/${article.slug}`}
        className={cn(
          "group flex items-start gap-3 p-3 rounded-xl hover:bg-muted/60 transition-colors",
          className,
        )}
      >
        <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
          {article.coverImage ? (
            <img
              src={article.coverImage}
              alt={article.title}
              crossOrigin="anonymous"
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className={cn(
                "w-full h-full bg-gradient-to-br flex items-center justify-center",
                coverGradient,
              )}
            >
              <Clock className="w-4 h-4 text-white/80" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {article.title}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {article.readTime} menit · {article.citations.length} dalil
          </p>
        </div>
      </Link>
    );
  }

  // ── Default card (used in ArticlesHub grid) ─────────────────────────────
  return (
    <Link
      to={`/articles/${article.slug}`}
      className={cn(
        "group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col",
        className,
      )}
    >
      <div className="relative h-36 overflow-hidden">
        {article.coverImage ? (
          <>
            <img
              src={article.coverImage}
              alt={article.title}
              crossOrigin="anonymous"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </>
        ) : (
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br pattern-geometric-dark",
              coverGradient,
            )}
          >
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <span className="font-arabic text-7xl text-white select-none">
                ع
              </span>
            </div>
          </div>
        )}
        <div className="absolute top-3 right-3">
          {article.featured && (
            <span className="px-2 py-0.5 rounded-full bg-gold/90 text-accent-foreground text-[10px] font-bold">
              Unggulan
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="px-2.5 py-1 rounded-full bg-black/40 text-white text-[10px] font-medium backdrop-blur-sm">
            {chapterLabel}
          </span>
        </div>
      </div>
      <div className="flex-1 p-4 flex flex-col">
        <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
          {article.title}
        </h3>
        <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed flex-1">
          {article.summary}
        </p>
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {article.readTime} mnt
          </span>
          <span className="font-semibold text-primary group-hover:underline">
            Selengkapnya
          </span>
        </div>
      </div>
    </Link>
  );
}
