import { Link } from 'react-router-dom'
import './MovieCard.css'

const IMG_BASE = 'https://image.tmdb.org/t/p/w500'

export function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className='movie-card'>
      <img src={IMG_BASE + movie.poster_path} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>⭐ {movie.vote_average.toFixed(1)}</p>
    </Link>
  )
}