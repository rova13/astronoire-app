import { getNewsSorted } from "@/lib/db";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Actualités",
};

// Nombre d'actualités par page
const PAGE_SIZE = 6;

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

interface Props {
  searchParams: { page?: string };
}

export default function ActualitesPage({ searchParams }: Props) {
  const allNews = getNewsSorted();
  const page = Math.max(1, parseInt(searchParams.page ?? "1", 10));
  const totalPages = Math.max(1, Math.ceil(allNews.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const news = allNews.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-bebas text-6xl mb-12">Actualités</h1>

      {news.length === 0 ? (
        <p className="text-zinc-500">Aucune actualité pour le moment.</p>
      ) : (
        <div className="space-y-8">
          {news.map((item) => (
            <article
              key={item.id}
              className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800"
            >
              <div className="flex items-center gap-3 mb-4">
                <time className="text-zinc-500 text-xs">
                  {formatDate(item.published_at)}
                </time>
                {item.auto_generated && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-500">
                    IA
                  </span>
                )}
              </div>
              <h2 className="font-bebas text-3xl mb-3">{item.title}</h2>
              <p className="text-zinc-400 leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-12 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`/actualites?page=${p}`}
              className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${
                p === currentPage
                  ? "bg-club text-zinc-950"
                  : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"
              }`}
              style={p === currentPage ? { backgroundColor: "var(--club-color)" } : {}}
            >
              {p}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
