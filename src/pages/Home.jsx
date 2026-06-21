import { useEffect, useState, useCallback } from "react";
import { fetchNews } from "../services/newsService";
import NewsCard from "../components/NewsCard";
import SkeletonCard from "../components/SkeletonCard";

const SKELETON_COUNT = 10;

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadNews = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const categories = JSON.parse(localStorage.getItem("newsCategories")) || [];
      const data = await fetchNews(categories.join(","));
      setArticles(data);
    } catch (err) {
      console.error("Error loading news:", err);
      setError("Could not load news. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadNews(); }, [loadNews]);

  const categoryLabel = (() => {
    const cats = JSON.parse(localStorage.getItem("newsCategories")) || [];
    if (cats.length === 0) return "Today's Headlines";
    if (cats.length === 1) return cats[0].charAt(0).toUpperCase() + cats[0].slice(1);
    return "Your Topics";
  })();

  return (
    <div>
      <div className="section-header">
        <h1>{categoryLabel}</h1>
        <div className="section-header-right">
          {!loading && articles.length > 0 && (
            <span className="section-count">{articles.length} stories</span>
          )}
          <button
            className="refresh-btn"
            onClick={loadNews}
            disabled={loading}
            title="Refresh news"
          >
            <svg
              className={`refresh-icon${loading ? " spinning" : ""}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
              <path d="M21 3v5h-5" />
            </svg>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>
      </div>

      {error && <p className="error-row">{error}</p>}

      <div className={`news-grid${loading && articles.length > 0 ? " news-grid-refreshing" : ""}`}>
        {loading && articles.length === 0
          ? Array.from({ length: SKELETON_COUNT }, (_, i) => (
              <SkeletonCard key={i} featured={i === 0} />
            ))
          : articles.map((article, index) => (
              <NewsCard key={index} article={article} />
            ))
        }
      </div>
    </div>
  );
}

export default Home;
