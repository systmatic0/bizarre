import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import PageLayout from './components/PageLayout'
import SiteFooter from './components/SiteFooter'
import Home from './pages/Home'

const Shots = lazy(() => import('./pages/Shots'))
const Moon = lazy(() => import('./pages/docs/Moon'))
const Fudy = lazy(() => import('./pages/docs/Fudy'))

function App() {
  return (
    <PageLayout>
      <Suspense>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/photos' element={<Shots />} />
          <Route path='/shots' element={<Navigate to='/photos' replace />} />
          <Route path='/docs/moon' element={<Moon />} />
          <Route path='/docs/fudy' element={<Fudy />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
        <SiteFooter />
      </Suspense>
    </PageLayout>
  )
}

export default App
