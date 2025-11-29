import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Landing from './pages/Landing'
import Home from './pages/Home'
import About from './pages/About'
import Consultations from './pages/Consultations'
import Courses from './pages/Courses'
import PrivateCook from './pages/PrivateCook'
import Contact from './pages/Contact'
import Nourish from './pages/Nourish'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: 'home',
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'consultations',
        element: <Consultations />,
      },
      {
        path: 'courses',
        element: <Courses />,
      },
      {
        path: 'private-cook',
        element: <PrivateCook />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'nourish',
        element: <Nourish />,
      },
    ],
  },
])
