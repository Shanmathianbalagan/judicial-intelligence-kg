import { useMemo, useState } from "react";
import ForceGraph2D from "react-force-graph-2d";

const nodeTypeStyles = {
  case: { color: "#0b6b4b", bg: "bg-emerald-100 text-emerald-800", label: "Case" },
  judge: { color: "#1d4ed8", bg: "bg-blue-100 text-blue-800", label: "Judge" },
  law: { color: "#b45309", bg: "bg-amber-100 text-amber-800", label: "Law" }
};

const relationStyles = {
  CITES: "bg-slate-100 text-slate-700",
  DECIDED_BY: "bg-blue-100 text-blue-700",
  APPLIES: "bg-amber-100 text-amber-700"
};

const GraphComponent = ({ graphData }) => {
  const [activeNode, setActiveNode] = useState(null);

  const formattedGraph = useMemo(() => {
    if (!graphData) {
      return { nodes: [], links: [] };
    }

    return {
      nodes: graphData.nodes.map((node) => ({
        id: node.id,
        label: node.label,
        type: node.type
      })),
      links: graphData.edges.map((edge) => ({
        source: edge.source,
        target: edge.target,
        label: edge.relation
      }))
    };
  }, [graphData]);

  const nodeRelations = useMemo(() => {
    if (!activeNode || !formattedGraph.links.length) {
      return [];
    }

    return formattedGraph.links.filter((link) => {
      const sourceId = typeof link.source === "object" ? link.source.id : link.source;
      const targetId = typeof link.target === "object" ? link.target.id : link.target;
      return sourceId === activeNode.id || targetId === activeNode.id;
    });
  }, [activeNode, formattedGraph.links]);

  return (
    <section className="animate-floatIn rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-panel">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink-900">Relationship Graph</h2>
          <p className="text-sm text-slate-500">Click a node to inspect connected relationships.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">Case</span>
          <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-800">Judge</span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">Law</span>
        </div>
      </div>

      {formattedGraph.nodes.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
          <p className="text-sm text-slate-600">Select a case and click Visualize to load connected entities.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="h-[540px] overflow-hidden rounded-xl border border-slate-200 bg-white">
            <ForceGraph2D
              graphData={formattedGraph}
              nodeLabel={(node) => `${node.label} (${node.type})`}
              linkLabel={(link) => link.label}
              linkDirectionalParticles={1}
              linkDirectionalParticleSpeed={0.005}
              onNodeClick={(node) => setActiveNode(node)}
              nodeCanvasObject={(node, ctx, globalScale) => {
                const style = nodeTypeStyles[node.type] || { color: "#334155" };
                const label = node.label;
                const fontSize = 11 / globalScale;
                const radius = 6;

                ctx.beginPath();
                ctx.fillStyle = style.color;
                ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI, false);
                ctx.fill();

                ctx.font = `${fontSize}px Manrope, sans-serif`;
                ctx.fillStyle = "#0f172a";
                ctx.fillText(label, node.x + radius + 2, node.y + 3);
              }}
            />
          </div>

          <aside className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Node Inspector</h3>

            {!activeNode ? (
              <p className="mt-4 text-sm text-slate-600">Click any graph node to view details here.</p>
            ) : (
              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Label</p>
                  <p className="font-semibold text-ink-900">{activeNode.label}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Type</p>
                  <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${nodeTypeStyles[activeNode.type]?.bg || "bg-slate-100 text-slate-700"}`}>
                    {nodeTypeStyles[activeNode.type]?.label || activeNode.type}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-slate-500">ID</p>
                  <p className="break-all font-medium text-slate-700">{activeNode.id}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Connected Relationships</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {nodeRelations.length === 0 ? (
                      <span className="rounded-full bg-slate-200 px-2 py-1 text-xs text-slate-600">No direct links</span>
                    ) : (
                      nodeRelations.map((relation, index) => (
                        <span
                          key={`${relation.label}-${index}`}
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${relationStyles[relation.label] || "bg-slate-100 text-slate-700"}`}
                        >
                          {relation.label}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </section>
  );
};

export default GraphComponent;
