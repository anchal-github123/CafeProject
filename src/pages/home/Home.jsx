import Hero from './Hero'
import { Suspense, lazy } from 'react'
import FadeInLeft from '../../animations/FadeInLeft'
// Lazy imports
const Hero2 = lazy(() => import('./Hero2'))
const Hero3 = lazy(() => import('./Hero3'))
const Hero4 = lazy(() => import('./Hero4'))
const Hero5 = lazy(() => import('./Hero5'))
const Hero6 = lazy(() => import('./Hero6'))

export default function Home() {
  return (
    <section>
      {/* First part (Hero loads instantly) */}
      <div className="firstpart">
        <div className="flex flex-col gap-10 max-w-7xl m-auto px-5 py-3 md:px-7 lg:px-6 lg:py-5">
        <Hero />
        </div>
      </div>

      {/* Second part (lazy-loaded components) */}
      <div className="secpart">
        <div className="flex flex-col gap-10 max-w-7xl m-auto px-5 py-3 md:px-7 lg:px-6 lg:py-5">
          <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
          <FadeInLeft><Hero2 /></FadeInLeft>
        <FadeInLeft><Hero3 /></FadeInLeft>
          
          </Suspense>
        </div>
      </div>

      {/* Third part (lazy-loaded components) */}
      <div className="flex flex-col gap-10 max-w-7xl m-auto px-5 py-3 md:px-7 lg:px-6 lg:py-5">
        <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
         <FadeInLeft><Hero4 /></FadeInLeft>
          <FadeInLeft><Hero5 /></FadeInLeft>
          <FadeInLeft><Hero6 /></FadeInLeft>
       
        </Suspense>
      </div>
    </section>
  )
}
