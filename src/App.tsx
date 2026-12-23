import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import PageLayout from './components/PageLayout'

import Home from './pages/Home'
import Shots from './pages/Shots'
import Moon from './pages/docs/Moon'
import Fudy from './pages/docs/Fudy'
import Tunes from './pages/Tunes'



function App() {
  return (
    <PageLayout>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/photos' element={<Shots />} />
        {/* Its old address. */}
        <Route path='/shots' element={<Navigate to='/photos' replace />} />
        <Route path='/tunes' element={<Tunes />} />
        <Route path='/docs/moon' element={<Moon />} />
        <Route path='/docs/fudy' element={<Fudy />} />
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </PageLayout>
  )
}

export default App
