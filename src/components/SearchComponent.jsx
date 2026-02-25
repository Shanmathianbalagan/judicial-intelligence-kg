import { useState } from "react";

const suggestions = ["Constitutional amendment", "Article 21", "Justice Chandrachud"];

const SearchComponent = ({ onSearch, loading }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!query.trim()) {
      return;
    }
    onSearch(query.trim());
  };

  const handleSuggestionClick = (value) => {
    setQuery(value);
    onSearch(value);
  };

  return (
    <section className="animate-floatIn rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-panel">
      <h2 className="text-lg font-bold text-ink-900">Search Judicial Cases</h2>
      <p className="mt-1 text-sm text-slate-500">
        Search by case name, judge name, law, or legal concept.
      </p>

      <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try: Kesavananda Bharati"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none ring-brand-300 transition placeholder:text-slate-400 focus:ring"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => handleSuggestionClick(item)}
            className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 transition hover:bg-brand-100"
          >
            {item}
          </button>
        ))}
      </div>
    </section>
  );
};

export default SearchComponent;
