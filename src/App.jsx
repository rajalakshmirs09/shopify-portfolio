import { lazy, Suspense } from 'react'
const Portfolio = lazy(() => import('./sections/Portfolio'))

export default function App() {
  return (
    <Suspense fallback={<div className="loader">RAJI<span>.</span></div>}>
      <Portfolio />
    </Suspense>
  )
}
