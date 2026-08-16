import Link from 'next/link'

export default function Home() {
  return (
    <main>
      <div className="home-market-data" aria-hidden="true">
        <span className="market-label market-price-1">EUR/USD 1.0842</span>
        <span className="market-label orange market-price-2">GBP/USD +0.82%</span>
        <span className="market-label market-price-3">XAU/USD 2,418</span>
        <span className="market-label orange market-price-4">FX SESSION</span>

        <div className="market-volume">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
      <div className="bg-glow"></div>
      <div className="container">
        <h1>
          <span className="white">Bullseye</span>
          <span className="orange"> FX</span>
        </h1>
        <p>Precision. Discipline. Execution.</p>
        <div className="buttons">
          <Link href="/signup" className="btn-primary">Get Started</Link>
          <Link href="/dashboard" className="btn-secondary">View Dashboard</Link>
        </div>
      </div>
    </main>
  )
}
