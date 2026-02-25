import { useMemo } from "react";

const ResultsComponent = ({ cases, selectedCaseId, onSelectCase }) => {
  const totalCourts = useMemo(() => {
    return new Set(cases.map((item) => item.court).filter(Boolean)).size;
  }, [cases]);

  if (!cases.length) {
    return (
      <section className="animate-floatIn rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-panel">
        <h2 className="text-lg font-bold text-ink-900">Search Results</h2>
        <p className="mt-3 text-sm text-slate-500">
          No results yet. Start by searching a case name, judge, or law.
        </p>
      </section>
    );
  }

  return (
    <section className="animate-floatIn rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-ink-900">Search Results</h2>
        <div className="flex gap-2">
          <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            {cases.length} Cases
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {totalCourts} Courts
          </span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-semibold">Select</th>
              <th className="px-4 py-3 font-semibold">Case Name</th>
              <th className="px-4 py-3 font-semibold">Court</th>
              <th className="px-4 py-3 font-semibold">Year</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {cases.map((item) => {
              const checked = selectedCaseId === item.case_id;

              return (
                <tr
                  key={item.case_id}
                  className={`cursor-pointer transition hover:bg-slate-50 ${checked ? "bg-brand-50" : ""}`}
                  onClick={() => onSelectCase(item.case_id)}
                >
                  <td className="px-4 py-3">
                    <input
                      type="radio"
                      name="selectedCase"
                      checked={checked}
                      onChange={() => onSelectCase(item.case_id)}
                      className="h-4 w-4 accent-brand-500"
                    />
                  </td>
                  <td className="px-4 py-3 font-semibold text-ink-900">{item.case_name}</td>
                  <td className="px-4 py-3 text-slate-600">{item.court || "Not available"}</td>
                  <td className="px-4 py-3 text-slate-600">{item.year || "-"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ResultsComponent;
