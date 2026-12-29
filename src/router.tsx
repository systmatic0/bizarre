import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import ContextualVariables from './pages/story/ContextualVariables'
import Elsewhere from './pages/story/Elsewhere'
import UnforgettableSound from './pages/story/UnforgettableSound'

const Shots = lazy(() => import('./pages/Shots'))
const Music = lazy(() => import('./pages/Music'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Moon = lazy(() => import('./pages/story/Moon'))
const Fudy = lazy(() => import('./pages/story/Fudy'))

// Routes live here rather than in a <Routes> block, where <Link viewTransition> does nothing.
export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/photos', element: <Shots /> },
      { path: '/music', element: <Music /> },
      { path: '/privacy', element: <Privacy /> },
      { path: '/shots', element: <Navigate to='/photos' replace /> },
      { path: '/story/unforgettable-sound', element: <UnforgettableSound /> },
      { path: '/story/elsewhere', element: <Elsewhere /> },
      { path: '/story/contextual-variable-system', element: <ContextualVariables /> },
      { path: '/story/moon', element: <Moon /> },
      { path: '/story/fudy', element: <Fudy /> },
      // The case studies used to live under /docs.
      { path: '/docs/moon', element: <Navigate to='/story/moon' replace /> },
      { path: '/docs/fudy', element: <Navigate to='/story/fudy' replace /> },
      { path: '*', element: <Navigate to='/' replace /> },
    ],
  },
])
