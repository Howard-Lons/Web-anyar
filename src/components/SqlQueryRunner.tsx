import { useState } from 'react';
import { Terminal, Play, CheckCircle, RefreshCw, Database, Cpu, Clock, Layers } from 'lucide-react';

interface QueryPreset {
  id: string;
  name: string;
  database: string;
  sql: string;
  executionMs: number;
  rowsAffected: number;
  results: Record<string, any>[];
}

const SAMPLE_QUERIES: QueryPreset[] = [
  {
    id: 'query-1',
    name: 'Causal Customer Churn Uplift',
    database: 'Snowflake (Warehouse: PROD_ANALYTICS_XL)',
    sql: `WITH account_cohorts AS (
  SELECT 
    account_id,
    subscription_arr,
    DATEDIFF('day', last_login, CURRENT_DATE()) AS inactivity_days,
    DML_ESTIMATE_ITE(account_id) AS uplift_score
  FROM prod_warehouse.saas_accounts
  WHERE contract_expiry_days <= 90
)
SELECT 
  CASE 
    WHEN uplift_score > 0.65 THEN 'High Persuasible (Target Discount)'
    WHEN uplift_score BETWEEN 0.20 AND 0.65 THEN 'Medium Organic Renewal'
    ELSE 'Do Not Disturb / Sure Thing'
  END AS retention_strategy,
  COUNT(account_id) AS total_accounts,
  ROUND(SUM(subscription_arr), 2) AS total_arr_at_risk,
  ROUND(AVG(uplift_score), 3) as avg_causal_lift
FROM account_cohorts
GROUP BY 1
ORDER BY total_arr_at_risk DESC;`,
    executionMs: 114,
    rowsAffected: 3,
    results: [
      { retention_strategy: 'High Persuasible (Target Discount)', total_accounts: 142, total_arr_at_risk: '$6,840,000', avg_causal_lift: 0.812 },
      { retention_strategy: 'Medium Organic Renewal', total_accounts: 489, total_arr_at_risk: '$18,320,000', avg_causal_lift: 0.425 },
      { retention_strategy: 'Do Not Disturb / Sure Thing', total_accounts: 820, total_arr_at_risk: '$34,100,000', avg_causal_lift: 0.084 },
    ]
  },
  {
    id: 'query-2',
    name: 'Dynamic Supply Chain Stockout Prevention',
    database: 'ClickHouse (Cluster: SHARD_EU_NORTH)',
    sql: `SELECT 
  warehouse_region,
  sku_category,
  current_inventory_units,
  PROBABILISTIC_DEMAND_7D(sku_id) AS predicted_demand,
  ROUND((current_inventory_units - predicted_demand) / predicted_demand * 100, 1) AS buffer_ratio_pct
FROM inventory_telemetry
WHERE buffer_ratio_pct < 15.0
ORDER BY buffer_ratio_pct ASC
LIMIT 5;`,
    executionMs: 42,
    rowsAffected: 4,
    results: [
      { warehouse_region: 'Frankfurt-Hub-02', sku_category: 'Industrial Sensors', current_inventory_units: 1200, predicted_demand: 4800, buffer_ratio_pct: '-75.0%' },
      { warehouse_region: 'Rotterdam-Port-01', sku_category: 'Microcontrollers', current_inventory_units: 3400, predicted_demand: 9100, buffer_ratio_pct: '-62.6%' },
      { warehouse_region: 'Hamburg-Central', sku_category: 'Power Modules', current_inventory_units: 5100, predicted_demand: 6400, buffer_ratio_pct: '-20.3%' },
      { warehouse_region: 'Munich-South', sku_category: 'Optics Hardware', current_inventory_units: 8200, predicted_demand: 8800, buffer_ratio_pct: '-6.8%' },
    ]
  }
];

export default function SqlQueryRunner() {
  const [selectedQuery, setSelectedQuery] = useState<QueryPreset>(SAMPLE_QUERIES[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [hasExecuted, setHasExecuted] = useState(true);

  const handleRun = () => {
    setIsRunning(true);
    setHasExecuted(false);
    setTimeout(() => {
      setIsRunning(false);
      setHasExecuted(true);
    }, 450);
  };

  return (
    <div className="glass-card rounded-2xl border border-white/10 overflow-hidden space-y-0">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-black/60 border-b border-white/10 text-xs font-mono">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-zinc-400 ml-2 border-l border-white/10 pl-3">
            vance-data-engine --sql-console
          </span>
        </div>

        <div className="flex items-center gap-2">
          {SAMPLE_QUERIES.map((q) => (
            <button
              key={q.id}
              onClick={() => {
                setSelectedQuery(q);
                setHasExecuted(true);
              }}
              className={`px-2.5 py-1 rounded text-[11px] transition-all ${
                selectedQuery.id === q.id
                  ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40 font-semibold'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white'
              }`}
            >
              {q.name}
            </button>
          ))}
        </div>
      </div>

      {/* SQL Editor View */}
      <div className="p-5 bg-[#08080c] relative">
        <div className="flex items-center justify-between pb-3 text-[11px] font-mono text-zinc-400">
          <span className="flex items-center gap-1.5 text-blue-400">
            <Database className="w-3.5 h-3.5" />
            Target DB: {selectedQuery.database}
          </span>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs shadow-lg shadow-emerald-600/20 transition-all disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Executing Query...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Execute Query</span>
              </>
            )}
          </button>
        </div>

        <pre className="p-4 rounded-xl bg-black/80 border border-white/10 font-mono text-xs text-blue-200 overflow-x-auto leading-relaxed">
          <code>{selectedQuery.sql}</code>
        </pre>
      </div>

      {/* Query Execution Metrics & Table Results */}
      {hasExecuted && (
        <div className="border-t border-white/10 bg-[#0c0c12] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-zinc-400 border-b border-white/[0.08] pb-3">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" /> Status: 200 OK
              </span>
              <span className="flex items-center gap-1.5 text-zinc-300">
                <Clock className="w-3.5 h-3.5 text-blue-400" /> Latency: {selectedQuery.executionMs}ms
              </span>
              <span className="flex items-center gap-1.5 text-zinc-300">
                <Layers className="w-3.5 h-3.5 text-purple-400" /> Rows Returned: {selectedQuery.rowsAffected}
              </span>
            </div>
            <span className="text-zinc-500">Query ID: qry_{Math.random().toString(36).substring(2, 8)}</span>
          </div>

          {/* Render Data Grid Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-zinc-400 bg-white/[0.02]">
                  {Object.keys(selectedQuery.results[0] || {}).map((col) => (
                    <th key={col} className="p-2.5 font-semibold capitalize text-blue-300">
                      {col.replace(/_/g, ' ')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selectedQuery.results.map((row, idx) => (
                  <tr key={idx} className="border-b border-white/[0.05] hover:bg-white/[0.03] text-zinc-200">
                    {Object.values(row).map((val, cIdx) => (
                      <td key={cIdx} className="p-2.5 font-sans">
                        {String(val)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
