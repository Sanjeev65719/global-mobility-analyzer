import { lazy, Suspense } from 'react'
import { Link, Route, Routes } from 'react-router-dom'

const Home = lazy(() => import('./features/Home'))

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">Global Mobility Analyzer</Link>
        <span className="environment">Mock data</span>
      </header>
      <main>
        <Suspense fallback={<div className="skeleton" aria-label="Loading" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}
