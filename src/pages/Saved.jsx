import { useEffect, useState } from "react";
import NewsCard from "../components/NewsCard";

function Saved() {
  const [savedArticles, setSavedArticles] = useState([]);
  const [sortOrder, setSortOrder] = useState("desc");

  const load = () => {
    const stored = JSON.parse(localStorage.getItem("savedNews")) || [];
    setSavedArticles(stored);
  };

  useEffect(() => {
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  const sorted = [...savedArticles].sort((a, b) => {
    const ta = new Date(a.publishedAt || 0).getTime();
    const tb = new Date(b.publishedAt || 0).getTime();
    return sortOrder === "desc" ? tb - ta : ta - tb;
  });

  return (
    <div>
      <div className="section-header">
        <h1>Saved</h1>
        <div className="section-header-right">
          {savedArticles.length > 0 && (
            <span className="section-count">{savedArticles.length} articles</span>
          )}
          {savedArticles.length > 1 && (
            <div className="sort-toggle">
              <button
                className={`sort-btn${sortOrder === "desc" ? " active" : ""}`}
                onClick={() => setSortOrder("desc")}
                title="Newest first"
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3v10M4 9l4 4 4-4" />
                </svg>
                Newest
              </button>
              <button
                className={`sort-btn${sortOrder === "asc" ? " active" : ""}`}
                onClick={() => setSortOrder("asc")}
                title="Oldest first"
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 13V3M4 7l4-4 4 4" />
                </svg>
                Oldest
              </button>
            </div>
          )}
        </div>
      </div>

      {savedArticles.length === 0 ? (
        <div className="saved-empty">
          <p className="saved-empty-headline">Nothing saved yet.</p>
          <p className="saved-empty-sub">
            Bookmark stories from the home feed or search to read them later.
          </p>
        </div>
      ) : (
        <div className="news-grid">
          {sorted.map((article, index) => (
            <NewsCard key={index} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Saved;
