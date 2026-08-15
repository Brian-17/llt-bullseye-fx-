import Link from 'next/link'

export default function Home() {
  return (
    <main>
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
