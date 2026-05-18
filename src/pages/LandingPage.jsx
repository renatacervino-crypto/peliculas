import { useState, useEffect } from 'react'
import { get } from '../data/http.client'
import { MovieCard } from '../components/MovieCard'

export function LandingPage() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    get('/movie/popular')
      .then((data) => {
        setMovies(data.results)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Cargando...</p>

  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem', padding:'1rem' }}>
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  )
}