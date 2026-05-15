import { useFavourites } from '../context/FavouritesContext'
import CountryCard from '../components/CountryCard'
import { Link } from 'react-router-dom'

function Favourites() {
  const { favourites } = useFavourites()

  if (favourites.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>No favourites yet</h2>
        <Link to="/">Go Home</Link>
      </div>
    )
  }

  return (
    <div className="cards-grid">
      {favourites.map((country) => (
        <CountryCard key={country.cca3} country={country} />
      ))}
    </div>
  )
}

export default Favourites