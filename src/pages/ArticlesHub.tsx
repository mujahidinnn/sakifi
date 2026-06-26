import { ArticleCard } from "@/components/ArticleCard";
import { cn } from "@/lib/utils";
import { CHAPTER_META, COVER_COLORS, MOCK_ARTICLES } from "@/mocks/articles";
import type { ArticleChapter } from "@/types";
import { BookOpen, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ArticlesHub() {
  const [activeChapter, setActiveChapter] = useState<ArticleChapter | "all">(
    "all",
  );
  const [search, setSearch] = useState("");

  const filtered = MOCK_ARTICLES.filter((a) => {
    const matchChapter = activeChapter === "all" || a.chapter === activeChapter;
    const matchSearch =
      !search ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchChapter && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Page header */}
      <div className="mb-8 animate-fade-in">
        <p className="font-arabic text-xl text-accent mb-1">
          اقْرَأْ بِاسْمِ رَبِّكَ
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          Artikel & Edukasi
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl">
          Ensiklopedia keuangan syariah dengan dalil Al-Qur'an, Hadith, dan
          Fatwa Ulama. Temukan jawaban atas pertanyaan keuangan Anda.
        </p>
      </div>

      {/* Featured article banner — standalone editorial card */}
      <div
        className="relative rounded-3xl border border-border shadow-sm overflow-hidden mb-8 min-h-[220px] sm:min-h-[260px] bg-cover bg-right bg-no-repeat flex items-center"
        style={{
          backgroundImage:
            "url(https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/hub-banner-featured_a1f13b36.png)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background from-[40%] via-background/90 via-[62%] to-transparent pointer-events-none" />
        <div className="relative z-10 px-7 sm:px-10 py-8 max-w-[62%] flex flex-col justify-center">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground leading-tight tracking-tight">
            Ensiklopedia Keuangan Syariah
            <span className="block text-primary mt-0.5">
              Muamalah Sakinah & Berkah
            </span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Panduan literasi finansial kontemporer yang membedah tuntas hukum
            riba, investasi, hingga zakat profesi secara jernih — menghadirkan
            ketenangan hati dalam setiap keputusan transaksi berdasarkan
            Al-Qur'an, Hadith Sahih, dan Fatwa resmi DSN-MUI.
          </p>
          <Link
            to="/articles/bahaya-riba-pinjaman-online-pinjol"
            className="mt-5 self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
          >
            Mulai Membaca
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Cari artikel, topik, atau tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        <button
          onClick={() => setActiveChapter("all")}
          className={cn(
            "shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors",
            activeChapter === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
          )}
        >
          Semua Bab
        </button>
        {CHAPTER_META.map((chapter) => (
          <button
            key={chapter.id}
            onClick={() => setActiveChapter(chapter.id)}
            className={cn(
              "shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
              activeChapter === chapter.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
            )}
          >
            {chapter.title}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <BookOpen className="w-12 h-12 text-muted-foreground/30 mb-3" />
          <p className="text-muted-foreground">Tidak ada artikel yang cocok.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 stagger-children">
          {filtered.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              variant="default"
              className="animate-fade-in-up"
            />
          ))}
        </div>
      )}

      {activeChapter === "all" && !search && (
        <section className="mt-14 pt-10 border-t border-border">
          <h2 className="text-lg font-bold text-foreground mb-6">
            Jelajahi Berdasarkan Bab
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CHAPTER_META.map((chapter) => {
              const count = MOCK_ARTICLES.filter(
                (a) => a.chapter === chapter.id,
              ).length;
              const gradient =
                COVER_COLORS[chapter.id] ?? "from-primary to-primary/60";
              return (
                <button
                  key={chapter.id}
                  onClick={() => setActiveChapter(chapter.id)}
                  className={cn(
                    "group relative rounded-2xl overflow-hidden h-28 bg-gradient-to-br text-left p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sacred",
                    gradient,
                  )}
                >
                  <p className="text-white/60 text-[10px] font-medium">
                    {count} artikel
                  </p>
                  <p className="text-white font-bold text-sm mt-1 leading-snug">
                    {chapter.title}
                  </p>
                  <ChevronRight className="absolute bottom-3 right-3 w-4 h-4 text-white/40 group-hover:text-white/80 transition-colors" />
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
