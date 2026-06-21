function SkeletonCard({ featured = false }) {
  return (
    <article className={`news-card skeleton-card${featured ? " skeleton-featured" : ""}`} aria-hidden="true">
      <div className="skeleton-image" />
      <div className="skeleton-content">
        <div className="skeleton-meta">
          <div className="skeleton-line skeleton-source" />
          <div className="skeleton-line skeleton-date" />
        </div>
        <div className="skeleton-line skeleton-title-1" />
        <div className="skeleton-line skeleton-title-2" />
        <div className="skeleton-line skeleton-desc-1" />
        <div className="skeleton-line skeleton-desc-2" />
        <div className="skeleton-line skeleton-desc-3" />
        <div className="skeleton-actions">
          <div className="skeleton-line skeleton-badge" />
        </div>
      </div>
    </article>
  );
}

export default SkeletonCard;
