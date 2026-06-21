import { useState, useEffect } from "react";

const CATEGORY_MAP = {
  science_technology: { label: "Technology", color: "cat-tech" },
  economy_business_finance: { label: "Business", color: "cat-business" },
  politics_government: { label: "Politics", color: "cat-politics" },
  sport: { label: "Sports", color: "cat-sports" },
  health: { label: "Health", color: "cat-health" },
  arts_culture_entertainment: { label: "Entertainment", color: "cat-entertainment" },
  general: { label: "General", color: "cat-general" },
  nation: { label: "Politics", color: "cat-politics" },
};

function getReadingTime(text) {
  if (!text) return null;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return minutes < 1 ? "1 min read" : `${minutes} min read`;
}

function getCategoryMeta(article) {
  if (!article.category) return null;
  const cats = Array.isArray(article.category) ? article.category : [article.category];
  const first = cats[0];
  return CATEGORY_MAP[first] || { label: first, color: "cat-general" };
}

function NewsCard({ article }) {
  const [saved, setSaved] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const savedArticles = JSON.parse(localStorage.getItem("savedNews")) || [];
    setSaved(savedArticles.some((item) => item.url === article.url));
  }, [article.url]);

  const handleSaveToggle = () => {
    const savedArticles = JSON.parse(localStorage.getItem("savedNews")) || [];
    const updated = saved
      ? savedArticles.filter((item) => item.url !== article.url)
      : [...savedArticles, article];
    localStorage.setItem("savedNews", JSON.stringify(updated));
    setSaved(!saved);
  };

  const showPlaceholder = !article.urlToImage || imgError;

  const formattedDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : null;

  const readingTime = getReadingTime(article.description || article.content);
  const categoryMeta = getCategoryMeta(article);

  return (
    <article className="news-card">
      <a
        className="news-card-link"
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={article.title}
      >
        {showPlaceholder ? (
          <div className="news-card-img-placeholder" aria-hidden="true" />
        ) : (
          <img
            className="news-card-image"
            src={article.urlToImage}
            alt={article.title}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        )}

        <div className="news-content">
          <div className="news-meta">
            {article.source?.name && (
              <span className="news-source">{article.source.name}</span>
            )}
            {formattedDate && (
              <span className="news-date">{formattedDate}</span>
            )}
          </div>

          <h3>{article.title}</h3>

          {article.description && (
            <p className="news-description">{article.description}</p>
          )}

          <div className="news-actions">
            <div className="news-actions-left">
              {categoryMeta && (
                <span className={`category-badge ${categoryMeta.color}`}>
                  {categoryMeta.label}
                </span>
              )}
              {readingTime && (
                <span className="reading-time">{readingTime}</span>
              )}
            </div>

            <button
              className={`bookmark-btn${saved ? " saved" : ""}`}
              onClick={(e) => { e.preventDefault(); handleSaveToggle(); }}
              title={saved ? "Remove from saved" : "Save for later"}
              aria-label={saved ? "Remove from saved" : "Save article"}
            >
              <svg className="bookmark-icon" viewBox="0 0 24 24">
                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
              </svg>
            </button>
          </div>
        </div>
      </a>
    </article>
  );
}

export default NewsCard;
