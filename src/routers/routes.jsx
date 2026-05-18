import { createBrowserRouter } from 'react-router-dom'
import { LandingPage } from '../pages/LandingPage'
import { MovieDetail } from '../pages/MovieDetail'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/movie/:id',
    element: <MovieDetail />,
  },
])