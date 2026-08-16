"use client"

import { useEffect, useState } from "react"

const API_URL = "/api/dashboard/stats"

export default function DashboardPage() {
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState<any>(null)

  useEffect(() => {
    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error(`Dashboard API returned ${res.status}`)
        return res.json()
      })
      .then(setData)
      .catch(setError)
  }, [])

  if (error) {
    return (
      <main className="dashboard-page">
        <div className="dashboard-error">
          Error loading dashboard: {error.message}
        </div>
      </main>
    )
  }

  if (!data) {
    return (
      <main className="dashboard-page">
        <div className="dashboard-loading">Loading Bullseye FX...</div>
      </main>
    )
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <div className="dashboard-brand">
            <span>Bullseye</span><strong> FX</strong>
          </div>
          <p>Trading Dashboard</p>
        </div>

        <div className="market-status">
          <span className="status-dot"></span>
          MARKET OPEN
        </div>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-title">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Trading Performance</h1>
          </div>

          <button className="period-button">Today ▾</button>
        </div>

        <section className="stats-grid">
          <div className="stat-card featured">
            <p>Balance</p>
            <h2>${Number(data.balance || 0).toLocaleString()}</h2>
            <span className="stat-positive">Account Balance</span>
          </div>

          <div className="stat-card">
            <p>Win Rate</p>
            <h2>{data.win_rate ?? 0}%</h2>
            <span className="stat-positive">Performance</span>
          </div>

          <div className="stat-card">
            <p>Open Trades</p>
            <h2>{data.open_trades ?? 0}</h2>
            <span className="stat-muted">Currently active</span>
          </div>

          <div className="stat-card">
            <p>Total Trades</p>
            <h2>{data.recent_trades?.length ?? 0}</h2>
            <span className="stat-muted">Recent activity</span>
          </div>
        </section>

        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">ACTIVITY</p>
              <h2>Recent Trades</h2>
            </div>
            <button className="view-button">View all</button>
          </div>

          <div className="trade-list">
            {data.recent_trades?.length ? (
              data.recent_trades.map((trade: any, index: number) => (
                <div className="trade-row" key={index}>
                  <div className="trade-pair">
                    <div className="pair-icon">
                      {trade.pair?.slice(0, 2) || "FX"}
                    </div>
                    <div>
                      <strong>{trade.pair}</strong>
                      <span>Forex trade</span>
                    </div>
                  </div>

                  <div className="trade-result">
                    <strong className={trade.result === "WIN" ? "win" : "loss"}>
                      {trade.result}
                    </strong>
                    <span>{trade.pips} pips</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-trades">No recent trades yet.</div>
            )}
          </div>
        </section>

        <section className="dashboard-panel chart-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">PERFORMANCE</p>
              <h2>Equity Curve</h2>
            </div>
          </div>

          <div className="chart-placeholder">
            <div className="chart-line"></div>
            <span className="chart-label label-one">START</span>
            <span className="chart-label label-two">CURRENT</span>
          </div>
        </section>
      </section>
    </main>
  )
}
