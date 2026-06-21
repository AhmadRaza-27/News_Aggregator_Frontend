import { useState, useEffect } from "react";

const CATEGORY_ICONS = {
  technology: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  ),
  business: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="M7 16l4-4 4 4 4-7" />
    </svg>
  ),
  politics: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <rect x="9" y="13" width="6" height="8" />
    </svg>
  ),
  sports: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3c2.4 2.4 3 6 3 9s-.6 6.6-3 9" />
      <path d="M12 3c-2.4 2.4-3 6-3 9s.6 6.6 3 9" />
      <path d="M3 12h18" />
    </svg>
  ),
  science: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6v8l3.5 7.5A1 1 0 0 1 17.6 20H6.4a1 1 0 0 1-.9-1.5L9 11V3z" />
      <path d="M6.5 15h11" />
    </svg>
  ),
  entertainment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  ),
  health: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21C12 21 4 13.5 4 8.5a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 8.5C20 13.5 12 21 12 21z" />
    </svg>
  ),
};

const CATEGORIES = [
  { id: "technology",    label: "Technology"    },
  { id: "business",     label: "Business"      },
  { id: "politics",     label: "Politics"      },
  { id: "sports",       label: "Sports"        },
  { id: "science",      label: "Science"       },
  { id: "entertainment",label: "Entertainment" },
  { id: "health",       label: "Health"        },
];

function Preferences() {
  const [selected, setSelected] = useState([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("newsCategories")) || [];
    setSelected(stored);
  }, []);

  const toggle = (id) => {
    setSaved(false);
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const savePreferences = () => {
    localStorage.setItem("newsCategories", JSON.stringify(selected));
    setSaved(true);
  };

  return (
    <div>
      <div className="section-header">
        <h1>Topics</h1>
      </div>

      <p className="preferences-intro">
        Choose the topics you care about. Your home feed will show stories from
        these categories.
        {selected.length === 0 && " If none are selected, you'll see general headlines."}
      </p>

      <div className="category-grid">
        {CATEGORIES.map(({ id, label }) => (
          <div className="category-item" key={id}>
            <input
              type="checkbox"
              id={`cat-${id}`}
              checked={selected.includes(id)}
              onChange={() => toggle(id)}
            />
            <label className="category-label" htmlFor={`cat-${id}`}>
              <div className="category-check">
                <svg className="category-check-icon" viewBox="0 0 12 12">
                  <polyline points="2,6 5,9 10,3" />
                </svg>
              </div>
              <span className="category-icon">{CATEGORY_ICONS[id]}</span>
              <span className="category-name">{label}</span>
            </label>
          </div>
        ))}
      </div>

      <button className="save-btn" onClick={savePreferences}>
        Save preferences
      </button>

      {saved && (
        <div className="save-toast">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="2,7 5.5,10.5 12,3.5" />
          </svg>
          Saved. Head to Home to see your feed.
        </div>
      )}
    </div>
  );
}

export default Preferences;
