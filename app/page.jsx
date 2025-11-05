import Image from "next/image";

const transfers = [
  {
    id: "TX-58492",
    client: "Nebula Games Ltd",
    source: "EUR Wallet",
    destination: "USDC Treasury",
    amount: "€250,000",
    status: "settled",
    statusColor: "success",
    time: "08:45 UTC"
  },
  {
    id: "TX-58491",
    client: "Orbit Commerce",
    source: "GBP Wallet",
    destination: "BRL Cash-Out",
    amount: "£68,750",
    status: "processing",
    statusColor: "pending",
    time: "08:19 UTC"
  },
  {
    id: "TX-58490",
    client: "Helios Exchange",
    source: "USDC Treasury",
    destination: "JPY Liquidity",
    amount: "$120,000",
    status: "failed",
    statusColor: "failed",
    time: "07:58 UTC"
  }
];

const shortcuts = [
  { title: "SEPA Instant", subtitle: "EUR rails - <15s settlement" },
  { title: "FedNow", subtitle: "USD rails - 24/7/365" },
  { title: "Crypto Sweep", subtitle: "Auto convert idle balances" },
  { title: "Treasury Rebalance", subtitle: "Net exposure limits" }
];

const balances = [
  { type: "Fiat", value: "€6.3M", detail: "Across 12 currencies" },
  { type: "Crypto", value: "$4.8M", detail: "Multi-chain custody" },
  { type: "Pending", value: "$890K", detail: "Awaiting clearance" },
  { type: "Settled Today", value: "$2.1M", detail: "13 successful flows" }
];

export default function Page() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "2rem clamp(1rem, 4vw, 3.5rem)",
        display: "flex",
        flexDirection: "column",
        gap: "2rem"
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "2rem",
          flexWrap: "wrap"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "14px",
              background:
                "linear-gradient(135deg, rgba(106,215,255,0.32), rgba(86,180,248,0.12))",
              border: "1px solid rgba(106,215,255,0.5)",
              display: "grid",
              placeItems: "center",
              fontWeight: 700,
              letterSpacing: "0.05em",
              color: "var(--accent)"
            }}
          >
            AP
          </div>
          <div>
            <p
              style={{
                margin: 0,
                fontSize: "0.8rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--text-soft)"
              }}
            >
              AuroraPay Console
            </p>
            <h1
              style={{
                margin: "0.1rem 0 0",
                fontSize: "1.85rem",
                fontWeight: 600
              }}
            >
              Cross-border liquidity orchestration
            </h1>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="button-ghost">Schedule demo</button>
          <button className="button">
            Launch transfer
            <span style={{ fontSize: "1.2rem" }}>{">"}</span>
          </button>
        </div>
      </header>

      <section
        className="grid"
        style={{
          gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1.2fr)",
          alignItems: "stretch"
        }}
      >
        <div className="card" style={{ display: "grid", gap: "1.5rem" }}>
          <div className="card-header">
            <div>
              <p className="badge">Unified transfer designer</p>
              <h2 style={{ margin: "0.6rem 0 0", fontSize: "1.5rem" }}>
                Bridge fiat {"<>"} crypto in seconds
              </h2>
              <p
                style={{
                  margin: "0.6rem 0 0",
                  color: "var(--text-soft)",
                  maxWidth: "48ch"
                }}
              >
                Configure multi-hop flows spanning fiat rail partners, stablecoin
                liquidity, settlement windows, and compliance rules from a single
                interface.
              </p>
            </div>
            <div
              style={{
                padding: "1rem",
                borderRadius: "14px",
                background: "rgba(15, 24, 41, 0.6)",
                border: "1px solid rgba(106,215,255,0.25)",
                textAlign: "right"
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "0.75rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-soft)"
                }}
              >
                Net exposure
              </p>
              <p
                style={{
                  margin: "0.45rem 0 0",
                  fontSize: "1.3rem",
                  fontWeight: 600
                }}
              >
                $1.95M
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.7rem",
                  color: "var(--accent)"
                }}
              >
                -12% vs 7-day average
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gap: "1.25rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))"
            }}
          >
            <div
              style={{
                borderRadius: "16px",
                padding: "1.3rem",
                border: "1px solid rgba(255,255,255,0.05)",
                background:
                  "radial-gradient(circle at 20% 20%, rgba(106,215,255,0.18), transparent 60%), rgba(14,22,39,0.8)"
              }}
            >
              <h3 style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-soft)" }}>
                Transfer blueprint
              </h3>
              <p
                style={{
                  margin: "1rem 0 0",
                  fontSize: "1rem",
                  color: "var(--text-strong)",
                  fontWeight: 500
                }}
              >
                Nebula Games Treasury Sweep
              </p>
              <ul
                style={{
                  marginTop: "1rem",
                  display: "grid",
                  gap: "0.75rem",
                  fontSize: "0.85rem",
                  color: "var(--text-soft)"
                }}
              >
                <li>
                  1) Collect EUR via SEPA Instant{" "}
                  <span className="chip">+0.1%</span>
                </li>
                <li>
                  2) Auto convert to USDC (AUR Chain){" "}
                  <span className="chip">slippage guard</span>
                </li>
                <li>3) Route to Kraken Prime within 30 minutes</li>
                <li>4) Trigger settlement report for Finance</li>
              </ul>
            </div>

            <div
              style={{
                borderRadius: "16px",
                padding: "1.3rem",
                background:
                  "radial-gradient(circle at 80% 30%, rgba(86,180,248,0.15), transparent 60%), rgba(14,22,39,0.8)",
                border: "1px solid rgba(255,255,255,0.05)",
                display: "grid",
                gap: "0.8rem",
                alignContent: "start"
              }}
            >
              <h3 style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-soft)" }}>
                Compliance guardrails
              </h3>
              <div className="tag-list">
                <span className="chip">Per-rail KYB</span>
                <span className="chip">Geo-blocking</span>
                <span className="chip">AML watchlists</span>
              </div>
              <div
                style={{
                  padding: "1rem",
                  borderRadius: "12px",
                  background: "rgba(7, 13, 24, 0.7)",
                  border: "1px solid rgba(106,215,255,0.12)"
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: "var(--accent)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase"
                  }}
                >
                  Live signals
                </p>
                <p
                  style={{
                    margin: "0.6rem 0 0",
                    fontSize: "0.85rem",
                    color: "var(--text-soft)"
                  }}
                >
                  No sanction hits. 2 transfers awaiting enhanced due diligence.
                </p>
              </div>
            </div>

            <div
              style={{
                borderRadius: "16px",
                padding: "1.3rem",
                border: "1px solid rgba(255,255,255,0.05)",
                background:
                  "radial-gradient(circle at 50% 20%, rgba(106,215,255,0.1), transparent 70%), rgba(14,22,39,0.8)",
                display: "grid",
                gap: "1rem",
                alignContent: "start"
              }}
            >
              <h3 style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-soft)" }}>
                Automation
              </h3>
              <ul style={{ display: "grid", gap: "0.7rem", fontSize: "0.85rem" }}>
                <li>- Auto sweep idle balances &gt; $250k to yield pools</li>
                <li>- Instant alerts for mismatched settlement windows</li>
                <li>- Webhooks for ERP reconciliation &amp; batch payouts</li>
              </ul>
              <button className="button-ghost" style={{ width: "fit-content" }}>
                Manage recipes
              </button>
            </div>
          </div>
        </div>

        <aside className="grid" style={{ gap: "1.25rem" }}>
          <div className="card" style={{ display: "grid", gap: "1rem" }}>
            <div className="card-header">
              <div>
                <h3 style={{ margin: 0, fontSize: "1rem" }}>Transfer pipeline</h3>
                <p
                  style={{
                    margin: "0.35rem 0 0",
                    fontSize: "0.8rem",
                    color: "var(--text-soft)"
                  }}
                >
                  Monitor live flows across fiat &amp; crypto rails
                </p>
              </div>
              <span className="chip">Last update 10s ago</span>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th align="left">Client</th>
                  <th align="left">Route</th>
                  <th align="left">Amount</th>
                  <th align="left">Status</th>
                </tr>
              </thead>
              <tbody>
                {transfers.map((transfer) => (
                  <tr key={transfer.id}>
                    <td>
                      <div style={{ display: "grid", gap: "0.2rem" }}>
                        <strong
                          style={{
                            fontSize: "0.9rem",
                            color: "var(--text-strong)"
                          }}
                        >
                          {transfer.client}
                        </strong>
                        <span style={{ fontSize: "0.7rem", color: "var(--text-soft)" }}>
                          {transfer.id} - {transfer.time}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "grid", gap: "0.25rem" }}>
                        <span>{transfer.source}</span>
                        <span
                          style={{
                            fontSize: "0.7rem",
                            color: "var(--accent)",
                            letterSpacing: "0.05em"
                          }}
                        >
                          {"-> "}
                          {transfer.destination}
                        </span>
                      </div>
                    </td>
                    <td>
                      <strong
                        style={{
                          color: "var(--text-strong)",
                          fontSize: "0.9rem"
                        }}
                      >
                        {transfer.amount}
                      </strong>
                    </td>
                    <td>
                      <span className="status">
                        <span className={`status-dot ${transfer.statusColor}`} />
                        {transfer.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card" style={{ display: "grid", gap: "1rem" }}>
            <div className="card-header">
              <div>
                <h3 style={{ margin: 0, fontSize: "1rem" }}>Quick actions</h3>
                <p
                  style={{
                    margin: "0.35rem 0 0",
                    fontSize: "0.8rem",
                    color: "var(--text-soft)"
                  }}
                >
                  Launch predefined workflows
                </p>
              </div>
            </div>
            <div className="tile-grid">
              {shortcuts.map((shortcut) => (
                <div className="tile" key={shortcut.title}>
                  <strong>{shortcut.title}</strong>
                  <small>{shortcut.subtitle}</small>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h3 style={{ margin: 0, fontSize: "1.05rem" }}>Liquidity overview</h3>
            <p
              style={{
                margin: "0.35rem 0 0",
                fontSize: "0.8rem",
                color: "var(--text-soft)"
              }}
            >
              Real-time balances across fiat rails, on-chain custody, and pending
              settlements.
            </p>
          </div>
          <div className="tag-list">
            <span className="chip">T-0 settlement</span>
            <span className="chip">Multi-rail orchestration</span>
            <span className="chip">Risk heuristics</span>
          </div>
        </div>

        <div className="tile-grid">
          {balances.map((balance) => (
            <div className="tile" key={balance.type}>
              <strong>{balance.value}</strong>
              <small>{balance.type}</small>
              <p style={{ margin: "0.6rem 0 0", fontSize: "0.78rem" }}>
                {balance.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer
        style={{
          padding: "1.5rem 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          color: "var(--text-soft)",
          fontSize: "0.8rem",
          marginTop: "2rem"
        }}
      >
        <span>© {new Date().getFullYear()} AuroraPay Technologies</span>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a href="#">Security</a>
          <a href="#">Status</a>
          <a href="#">API Docs</a>
        </div>
      </footer>
    </main>
  );
}
