import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { SkeletonCard } from '../components/ui/Skeleton'

const Home = lazy(() => import('../pages/Home'))
const ProductDetail = lazy(() => import('../pages/ProductDetail'))
const NotFound = lazy(() => import('../pages/NotFound'))

const Fallback = () => (
  <div style={{ maxWidth: 1280, margin: '40px auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
    {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
  </div>
)

const RouterConfig = () => (
  <Suspense fallback={<Fallback />}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
)

export default RouterConfig