import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import './App.css'
import PageLayout from './components/PageLayout'
import SiteFooter from './components/SiteFooter'

function App() {
  return (
    <PageLayout>
      <Suspense>
        <Outlet />
        <SiteFooter />
      </Suspense>
    </PageLayout>
  )
}

export default App
