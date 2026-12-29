import { useCallback, useEffect, useState } from "react";
import { fetchHealthStatus, type HealthStatus } from "./lib/api.ts";

type CheckState =
  | { status: "loading" }
  | { status: "connected"; data: HealthStatus }
  | { status: "error"; message: string };

export default function App() {
  const [health, setHealth] = useState<CheckState>({ status: "loading" });

  const runHealthCheck = useCallback(async (signal?: AbortSignal) => {
    setHealth({ status: "loading" });
    try {
      const data = await fetchHealthStatus(signal);
      setHealth({ status: "connected", data });
    } catch (error) {
      if (signal?.aborted) {
        return;
      }
      const message =
        error instanceof Error ? error.message : "Unable to reach the QueueLess API.";
      setHealth({ status: "error", message });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void runHealthCheck(controller.signal);
    return () => controller.abort();
  }, [runHealthCheck]);

  return (
    <main className="page">
      <section className="card" aria-labelledby="app-title">
        <div className="eyebrow">Day 1 of 15 · Project Foundation</div>
        <h1 id="app-title" className="title">
          QueueLess
        </h1>
        <p className="subtitle">
          A virtual queue and digital token management system for clinics, banks, offices, and
          salons.
        </p>

        <div className="status-panel" aria-live="polite">
          <div className="status-header">
            <span className="status-label">API Health Check</span>
            <span className={`badge badge--${health.status}`}>
              {health.status === "loading" && "Checking..."}
              {health.status === "connected" && "Connected"}
              {health.status === "error" && "Offline"}
            </span>
          </div>

          {health.status === "connected" && (
            <dl className="details">
              <div>
                <dt>Service</dt>
                <dd>{health.data.service}</dd>
              </div>
              <div>
                <dt>Environment</dt>
                <dd>{health.data.environment}</dd>
              </div>
              <div>
                <dt>Uptime</dt>
                <dd>{health.data.uptimeSeconds}s</dd>
              </div>
              <div>
                <dt>Checked at</dt>
                <dd>{new Date(health.data.timestamp).toLocaleTimeString()}</dd>
              </div>
            </dl>
          )}

          {health.status === "error" && (
            <p className="error-text">
              {health.message} Start the backend with <code>npm run dev:server</code> and retry.
            </p>
          )}

          <button
            type="button"
            className="retry-button"
            onClick={() => void runHealthCheck()}
            disabled={health.status === "loading"}
          >
            {health.status === "loading" ? "Checking..." : "Re-check API"}
          </button>
        </div>

        <footer className="footer">
          Next up on Day 2: SQLite database foundation &amp; core schema.
        </footer>
      </section>
    </main>
  );
}
