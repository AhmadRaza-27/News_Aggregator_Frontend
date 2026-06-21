import { useState } from "react";
import { searchNews } from "../services/newsService";
import SearchBar from "../components/SearchBar";
import NewsCard from "../components/NewsCard";
import SkeletonCard from "../components/SkeletonCard";

const SKELETON_COUNT = 6;

function Search() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const runSearch = async (term) => {
    setLoading(true);
    setError("");
    setSearched(true);
    setQuery(term);
    setArticles([]);
    try {
      const data = await searchNews(term);
      setArticles(data);
    } catch (err) {
      console.error("Search error:", err);
      setError("Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => { if (query) runSearch(query); };

  return (
    <div>
      <div className="section-header">
        <h1>Search</h1>
      </div>

      <SearchBar onSearch={runSearch} />

      {error && <p className="error-row">{error}</p>}

      {!loading && searched && articles.length === 0 && !error && (
        <div className="search-empty">
          No results for "{query}"
          <p className="search-hint">Try different keywords or check your spelling.</p>
        </div>
      )}

      {(loading || articles.length > 0) && (
        <>
          {!loading && articles.length > 0 && (
            <div className="section-header" style={{ paddingTop: 0, marginBottom: 24 }}>
              <span className="section-count">{articles.length} results for "{query}"</span>
              <div className="section-header-right">
                <button className="refresh-btn" onClick={handleRefresh} title="Refresh results">
                  <svg
                    className="refresh-icon"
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
                  Refresh
                </button>
              </div>
            </div>
          )}

          <div className="news-grid">
            {loading
              ? Array.from({ length: SKELETON_COUNT }, (_, i) => (
                  <SkeletonCard key={i} />
                ))
              : articles.map((article, index) => (
                  <NewsCard key={index} article={article} />
                ))
            }
          </div>
        </>
      )}
    </div>
  );
}

export default Search;
