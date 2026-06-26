import { ArticleCard } from "@/components/ArticleCard";
import { ShariaCitation } from "@/components/ShariaCitation";
import { cn } from "@/lib/utils";
import { CHAPTER_META, COVER_COLORS, MOCK_ARTICLES } from "@/mocks/articles";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

const CHAPTER_LABELS: Record<string, string> = Object.fromEntries(
  CHAPTER_META.map((c) => [c.id, c.title]),
);

function renderContent(content: string) {
  const paragraphs = content.split("\n\n");
  return paragraphs.map((para, i) => {
    const isNumbered = /^\d+\.\s/.test(para);
    const isBullet = /^-\s/.test(para);

    if (isNumbered || isBullet) {
      const lines = para.split("\n").filter(Boolean);
      return (
        <ul
          key={i}
          className={cn(
            "my-4 space-y-2",
            isNumbered ? "list-decimal pl-5" : "list-disc pl-5",
          )}
        >
          {lines.map((line, j) => {
            const clean = line.replace(/^\d+\.\s|^-\s/, "");
            return (
              <li
                key={j}
                className="text-foreground/90 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: clean.replace(
                    /\*\*(.+?)\*\*/g,
                    "<strong>$1</strong>",
                  ),
                }}
              />
            );
          })}
        </ul>
      );
    }

    if (
      para.length < 80 &&
      (para.endsWith(":") || para.match(/^[A-Z\u00C0-\u024F]/))
    ) {
      return (
        <h3 key={i} className="text-lg font-bold text-foreground mt-6 mb-2">
          {para.replace(/:$/, "")}
        </h3>
      );
    }

    return (
      <p
        key={i}
        className="text-foreground/90 leading-[1.9] my-4"
        dangerouslySetInnerHTML={{
          __html: para.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"),
        }}
      />
    );
  });
}

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [slug]);

  const article = MOCK_ARTICLES.find((a) => a.slug === slug);

  if (!article) return <Navigate to="/articles" replace />;

  const related = MOCK_ARTICLES.filter(
    (a) =>
      a.id !== article.id &&
      (a.chapter === article.chapter ||
        a.tags.some((t) => article.tags.includes(t))),
  ).slice(0, 3);

  const coverGradient =
    COVER_COLORS[article.chapter] ?? "from-primary to-primary/80";

  return (
    <div>
      <div
        className="relative bg-cover bg-center min-h-[280px] sm:min-h-[350px] flex items-end"
        style={{
          backgroundImage: article.coverImage
            ? `url(${article.coverImage})`
            : undefined,
          ...(article.coverImage ? {} : {}),
        }}
      >
        {!article.coverImage && (
          <div
            className={cn("absolute inset-0 bg-gradient-to-br", coverGradient)}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-10 pt-16 w-full">
          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Artikel
          </Link>
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold border border-white/20 backdrop-blur-sm">
              {CHAPTER_LABELS[article.chapter] ?? article.chapter}
            </span>
            {article.featured && (
              <span className="px-3 py-1 rounded-full bg-accent/80 text-accent-foreground text-xs font-bold backdrop-blur-sm">
                Unggulan
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight drop-shadow-md">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 mt-4 text-white/70 text-sm">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {article.readTime} menit baca
            </span>
            <span>{article.author}</span>
            <span>
              {new Date(article.publishedAt).toLocaleDateString("id-ID", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <article className="lg:col-span-3">
            <p className="text-lg text-muted-foreground leading-relaxed border-l-4 border-primary/30 pl-5 mb-8 font-medium italic">
              {article.summary}
            </p>
            <div className="prose prose-slate max-w-none text-foreground">
              {renderContent(article.content)}
            </div>
            {article.citations.length > 0 && (
              <section className="mt-10 pt-8 border-t border-border">
                <div className="flex items-center gap-2 mb-5">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <h2 className="text-base font-bold text-foreground">
                    Dalil & Referensi Syariah
                  </h2>
                </div>
                <div className="space-y-1">
                  {article.citations.map((citation) => (
                    <ShariaCitation key={citation.id} citation={citation} />
                  ))}
                </div>
              </section>
            )}

            <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-bold text-sm text-foreground mb-4">
                Tentang Artikel
              </h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-muted-foreground text-xs">Penulis</dt>
                  <dd className="font-medium text-foreground">
                    {article.author}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs">Diterbitkan</dt>
                  <dd className="font-medium text-foreground">
                    {new Date(article.publishedAt).toLocaleDateString("id-ID", {
                      year: "numeric",
                      month: "long",
                    })}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs">Waktu Baca</dt>
                  <dd className="font-medium text-foreground">
                    {article.readTime} menit
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs">Dalil</dt>
                  <dd className="font-medium text-foreground">
                    {article.citations.length} referensi
                  </dd>
                </div>
              </dl>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="px-5 py-4 border-b border-border">
                  <h3 className="font-bold text-sm text-foreground">
                    Artikel Terkait
                  </h3>
                </div>
                <div className="p-3">
                  {related.map((a) => (
                    <ArticleCard key={a.id} article={a} variant="compact" />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
