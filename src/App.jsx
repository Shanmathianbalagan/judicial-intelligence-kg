import { useMemo, useState } from "react";
import SearchComponent from "./components/SearchComponent";
import ResultsComponent from "./components/ResultsComponent";
import GraphComponent from "./components/GraphComponent";
import { getCaseGraph, searchCases } from "./services/apiService";

const normalizeGraphResponse = (responseData) => {
  return {
    caseDetails: responseData.case_details || null,
    nodes: responseData.nodes || [],
    edges: responseData.edges || []
  };
};

const getTypeCount = (nodes, type) => nodes.filter((node) => node.type === type).length;

function App() {
  const [cases, setCases] = useState([]);
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [graphData, setGraphData] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [visualizeLoading, setVisualizeLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const graphMetrics = useMemo(() => {
    const nodes = graphData?.nodes || [];
    const edges = graphData?.edges || [];

    return {
      cases: getTypeCount(nodes, "case"),
      judges: getTypeCount(nodes, "judge"),
      laws: getTypeCount(nodes, "law"),
      relations: edges.length
    };
  }, [graphData]);

  const handleSearch = async (query) => {
    setErrorMessage("");
    setSearchLoading(true);
    setGraphData(null);

    try {
      const data = await searchCases(query);
      const results = data.results || [];
      setCases(results);
      setSelectedCaseId(results.length ? results[0].case_id : null);
    } catch (error) {
      setErrorMessage("Unable to fetch search results. Check backend API and try again.");
      setCases([]);
      setSelectedCaseId(null);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleVisualize = async () => {
    if (!selectedCaseId) {
      setErrorMessage("Please select one case before visualization.");
      return;
    }

    setErrorMessage("");
    setVisualizeLoading(true);

    try {
      const response = await getCaseGraph(selectedCaseId);
      const formattedData = normalizeGraphResponse(response);
      setGraphData(formattedData);
    } catch (error) {
      setErrorMessage("Unable to load graph data for selected case.");
      setGraphData(null);
    } finally {
      setVisualizeLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="animate-floatIn rounded-2xl border border-brand-100 bg-white/90 p-6 shadow-panel backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Legal Analytics Workspace</p>
              <h1 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">Judicial Intelligence Knowledge Graph</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Search legal cases and visualize relationships across citations, judges, and applicable laws.
              </p>
            </div>
            <button
              type="button"
              onClick={handleVisualize}
              disabled={visualizeLoading || !selectedCaseId}
              className="rounded-xl bg-ink-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {visualizeLoading ? "Building graph..." : "Visualize Selected Case"}
            </button>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <article className="animate-floatIn rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">Search Results</p>
            <p className="mt-2 text-2xl font-bold text-ink-900">{cases.length}</p>
          </article>
          <article className="animate-floatIn rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">Case Nodes</p>
            <p className="mt-2 text-2xl font-bold text-ink-900">{graphMetrics.cases}</p>
          </article>
          <article className="animate-floatIn rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">Judge Nodes</p>
            <p className="mt-2 text-2xl font-bold text-ink-900">{graphMetrics.judges}</p>
          </article>
          <article className="animate-floatIn rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">Relationships</p>
            <p className="mt-2 text-2xl font-bold text-ink-900">{graphMetrics.relations}</p>
          </article>
        </section>

        <SearchComponent onSearch={handleSearch} loading={searchLoading} />

        <div className="grid gap-6 xl:grid-cols-[1fr_1.35fr]">
          <ResultsComponent
            cases={cases}
            selectedCaseId={selectedCaseId}
            onSelectCase={setSelectedCaseId}
          />

          <GraphComponent graphData={graphData} />
        </div>

        {selectedCaseId && (
          <div className="rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm text-brand-700">
            Selected Case ID: <span className="font-semibold">{selectedCaseId}</span>
          </div>
        )}

        {errorMessage && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
